import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
dotenv.config({ path: path.join(root, ".env") });

const required = ["DB_HOST", "DB_PORT", "DB_USER", "DB_PASSWORD", "DB_NAME"];
const missing = required.filter((key) => !process.env[key]);

if (missing.length) {
  console.error(`.env faylda yetishmayapti: ${missing.join(", ")}`);
  console.error("`.env` fayl loyiha ildizida, package.json yonida bo'lishi kerak.");
  process.exit(1);
}

export const env = {
  port: Number(process.env.PORT) || 5050,
  jwtSecret: process.env.JWT_SECRET || "itlive_dev_secret",
  authRequired: process.env.AUTH_REQUIRED !== "false",
  db: {
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    user: process.env.DB_USER,
    password: String(process.env.DB_PASSWORD),
    database: process.env.DB_NAME,
  },
};
