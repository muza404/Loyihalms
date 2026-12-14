import pool from "../config/db.js";
import { BaseService } from "../core/base.service.js";
import { AppError } from "../utils/errors.js";

class RolesService extends BaseService {
  async idByName(name) {
    const { rows } = await pool.query("SELECT id FROM roles WHERE LOWER(name) = LOWER($1) LIMIT 1", [name]);
    if (!rows.length) throw new AppError(500, `Role "${name}" not found in roles table`);
    return rows[0].id;
  }
}

export default new RolesService("roles", {
  label: "Role",
  unique: [["name"]],
  children: [["users", "role_id"]],
});
