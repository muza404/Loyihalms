import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import pool from "../config/db.js";
import { env } from "../config/env.js";
import users from "./users.js";
import roles from "./roles.js";

const ACCOUNTS = [
  {
    passwordColumn: "password",
    role: () => "admin",
    find: (field) => `SELECT * FROM admins WHERE ${field === "phone" ? "phone" : "LOWER(email)"} = $1`,
  },
  {
    passwordColumn: "password_hash",
    role: (user) => user.role_name || "user",
    find: (field) => `SELECT u.*, r.name AS role_name FROM users u
                      LEFT JOIN roles r ON r.id = u.role_id
                      WHERE ${field === "phone" ? "u.phone" : "LOWER(u.email)"} = $1`,
  },
];

class AuthService {
  async register(data) {
    return users.create({ ...data, role_id: await roles.idByName("student") });
  }

  async login({ phone, email, password }) {
    const field = phone ? "phone" : "email";
    const value = phone || email;

    for (const account of ACCOUNTS) {
      const { rows } = await pool.query(account.find(field), [value]);
      for (const user of rows) {
        const hash = user[account.passwordColumn];
        if (!hash || !(await bcrypt.compare(String(password), String(hash)))) continue;

        const role = account.role(user);
        const token = jwt.sign({ id: user.id, role }, env.jwtSecret, { expiresIn: "1d" });
        return {
          token,
          user: { id: user.id, full_name: user.full_name, phone: user.phone, email: user.email, role },
        };
      }
    }
    return null;
  }
}

export default new AuthService();
