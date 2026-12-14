import bcrypt from "bcryptjs";
import pool from "../config/db.js";
import { AppError } from "../utils/errors.js";

export class BaseService {
  constructor(table, options = {}) {
    this.table = table;
    this.label = options.label || table;
    this.unique = options.unique || [];
    this.refs = options.refs || {};
    this.children = options.children || [];
    this.defaults = options.defaults || {};
    this.scope = options.scope || null;
    this.beforeCreate = options.beforeCreate || null;
    this.passwordColumn = options.passwordColumn || "password";
    this.select = options.select || `SELECT * FROM ${table}`;
    this.orderBy = options.orderBy || "id";
    this.idColumn = options.idColumn || "id";
  }

  clean(row) {
    if (row) {
      delete row.password;
      delete row.password_hash;
    }
    return row;
  }

  async checkRefs(data) {
    for (const [field, table] of Object.entries(this.refs)) {
      if (data[field] === undefined || data[field] === null) continue;
      const { rows } = await pool.query(`SELECT 1 FROM ${table} WHERE id = $1`, [data[field]]);
      if (!rows.length) throw new AppError(400, `${field}: no such record (id ${data[field]})`);
    }
  }

  async checkUnique(data, excludeId) {
    for (const group of this.unique) {
      if (group.some((column) => data[column] === undefined || data[column] === null)) continue;

      const params = [];
      const conditions = group.map((column) => {
        params.push(String(data[column]));
        return `LOWER(${column}::text) = LOWER($${params.length})`;
      });

      let sql = `SELECT id FROM ${this.table} WHERE ${conditions.join(" AND ")}`;
      if (excludeId) {
        params.push(excludeId);
        sql += ` AND id <> $${params.length}`;
      }

      const { rows } = await pool.query(sql, params);
      if (rows.length) throw new AppError(409, `${this.label} already exists (${group.join(", ")})`);
    }
  }

  async checkChildren(id) {
    for (const [table, column] of this.children) {
      const { rows } = await pool.query(`SELECT 1 FROM ${table} WHERE ${column} = $1 LIMIT 1`, [id]);
      if (rows.length) throw new AppError(409, `Cannot delete: other records depend on this ${this.label}`);
    }
  }

  async prepare(data) {
    const columns = [];
    const values = [];
    for (const [key, value] of Object.entries(data)) {
      if (key === "password") {
        columns.push(this.passwordColumn);
        values.push(await bcrypt.hash(String(value), 10));
      } else {
        columns.push(key);
        values.push(value);
      }
    }
    return { columns, values };
  }

  applyDefaults(data) {
    const result = { ...data };
    for (const [key, value] of Object.entries(this.defaults)) {
      if (result[key] === undefined) result[key] = typeof value === "function" ? value() : value;
    }
    return result;
  }

  async create(input) {
    const data = this.beforeCreate ? await this.beforeCreate({ ...input }) : { ...input };
    await this.checkRefs(data);
    await this.checkUnique(data);

    const { columns, values } = await this.prepare(this.applyDefaults(data));
    const placeholders = columns.map((_, index) => `$${index + 1}`).join(", ");
    const { rows } = await pool.query(
      `INSERT INTO ${this.table} (${columns.join(", ")}) VALUES (${placeholders}) RETURNING *`,
      values
    );
    return this.clean(rows[0]);
  }

  async getAll(query = {}) {
    const direction = String(query.order).toLowerCase() === "desc" ? "DESC" : "ASC";
    let sql = this.select;
    if (this.scope) sql += ` WHERE ${this.scope}`;
    sql += ` ORDER BY ${this.orderBy} ${direction}`;

    const params = [];
    const limit = Number.parseInt(query.limit, 10);
    if (limit > 0) {
      const size = Math.min(limit, 100);
      const page = Math.max(Number.parseInt(query.page, 10) || 1, 1);
      params.push(size, (page - 1) * size);
      sql += " LIMIT $1 OFFSET $2";
    }

    const { rows } = await pool.query(sql, params);
    return rows.map((row) => this.clean(row));
  }

  async getById(id) {
    const conditions = [`${this.idColumn} = $1`];
    if (this.scope) conditions.push(this.scope);
    const { rows } = await pool.query(`${this.select} WHERE ${conditions.join(" AND ")}`, [id]);
    return this.clean(rows[0]);
  }

  async findRaw(id) {
    const scope = this.scope ? ` AND ${this.scope}` : "";
    const { rows } = await pool.query(`SELECT * FROM ${this.table} WHERE id = $1${scope}`, [id]);
    return rows[0];
  }

  async update(id, data) {
    const found = await this.findRaw(id);
    if (!found) return false;

    await this.checkRefs(data);
    await this.checkUnique({ ...found, ...data }, id);

    const { columns, values } = await this.prepare(data);
    const assignments = columns.map((column, index) => `${column} = $${index + 1}`).join(", ");
    await pool.query(`UPDATE ${this.table} SET ${assignments} WHERE id = $${columns.length + 1}`, [...values, id]);
    return true;
  }

  async delete(id) {
    const found = await this.findRaw(id);
    if (!found) return false;

    await this.checkChildren(id);
    await pool.query(`DELETE FROM ${this.table} WHERE id = $1`, [id]);
    return true;
  }
}
