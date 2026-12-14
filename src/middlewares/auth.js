import jwt from "jsonwebtoken";
import pool from "../config/db.js";
import { env } from "../config/env.js";

function readToken(req) {
  const raw = req.headers.token || req.headers.authorization;
  if (!raw) return null;
  return raw.startsWith("Bearer ") ? raw.slice(7).trim() : raw;
}

async function isFirstAdminRequest(req) {
  if (req.method !== "POST" || req.path.replace(/\/+$/, "") !== "/admins") return false;
  try {
    const { rows } = await pool.query("SELECT 1 FROM admins LIMIT 1");
    return rows.length === 0;
  } catch {
    return false;
  }
}

export async function gate(req, res, next) {
  if (!env.authRequired) return next();
  if (await isFirstAdminRequest(req)) return next();

  const token = readToken(req);
  if (!token) return res.status(401).json({ status: 401, message: "Token is required" });

  try {
    req.user = jwt.verify(token, env.jwtSecret);
    next();
  } catch {
    res.status(401).json({ status: 401, message: "Invalid or expired token" });
  }
}
