import pool from "../config/db.js";

const TABLES = [
  `CREATE TABLE IF NOT EXISTS roles (
     id BIGSERIAL PRIMARY KEY,
     name VARCHAR(255) NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS course_categories (
     id BIGSERIAL PRIMARY KEY,
     name VARCHAR(255) NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS users (
     id BIGSERIAL PRIMARY KEY,
     role_id BIGINT NOT NULL,
     full_name VARCHAR(255) NOT NULL,
     phone VARCHAR(255),
     email VARCHAR(255),
     password_hash VARCHAR(255) NOT NULL,
     avatar VARCHAR(255),
     is_active BOOLEAN DEFAULT true,
     is_verified BOOLEAN DEFAULT false)`,
  `CREATE TABLE IF NOT EXISTS admins (
     id BIGSERIAL PRIMARY KEY,
     full_name VARCHAR(255) NOT NULL,
     email VARCHAR(255),
     phone VARCHAR(20),
     password VARCHAR(255) NOT NULL,
     created_at TIMESTAMP DEFAULT now())`,
  `CREATE TABLE IF NOT EXISTS courses (
     id BIGSERIAL PRIMARY KEY,
     category_id BIGINT NOT NULL,
     title VARCHAR(255) NOT NULL,
     description VARCHAR(255),
     price INT DEFAULT 0,
     status VARCHAR(255),
     created_at TIMESTAMP DEFAULT now())`,
  `CREATE TABLE IF NOT EXISTS enrollments (
     id BIGSERIAL PRIMARY KEY,
     student_id BIGINT NOT NULL,
     course_id BIGINT NOT NULL,
     enrolled_at TIMESTAMP DEFAULT now())`,
  `CREATE TABLE IF NOT EXISTS sections (
     id BIGSERIAL PRIMARY KEY,
     course_id BIGINT NOT NULL,
     title VARCHAR(255) NOT NULL,
     order_number INT)`,
  `CREATE TABLE IF NOT EXISTS lessons (
     id BIGSERIAL PRIMARY KEY,
     section_id BIGINT NOT NULL,
     title VARCHAR(255) NOT NULL,
     video_url VARCHAR(255),
     order_number INT)`,
  `CREATE TABLE IF NOT EXISTS materials (
     id BIGSERIAL PRIMARY KEY,
     lesson_id BIGINT NOT NULL,
     title VARCHAR(255),
     file_url VARCHAR(255),
     type VARCHAR(255))`,
  `CREATE TABLE IF NOT EXISTS assignments (
     id BIGSERIAL PRIMARY KEY,
     lesson_id BIGINT NOT NULL,
     title VARCHAR(255) NOT NULL,
     description TEXT,
     deadline TIMESTAMP,
     max_score INT)`,
  `CREATE TABLE IF NOT EXISTS submissions (
     id BIGSERIAL PRIMARY KEY,
     assignment_id BIGINT NOT NULL,
     student_id BIGINT NOT NULL,
     file_url VARCHAR(255),
     score INT,
     status VARCHAR(255))`,
  `CREATE TABLE IF NOT EXISTS comments (
     id BIGSERIAL PRIMARY KEY,
     user_id BIGINT NOT NULL,
     lesson_id BIGINT NOT NULL,
     parent_id BIGINT,
     text TEXT NOT NULL,
     created_at TIMESTAMP DEFAULT now())`,
  `CREATE TABLE IF NOT EXISTS course_assistants (
     id BIGSERIAL PRIMARY KEY,
     course_id BIGINT NOT NULL,
     assistant_id BIGINT NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS course_mentors (
     id BIGSERIAL PRIMARY KEY,
     course_id BIGINT NOT NULL,
     mentor_id BIGINT NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS payments (
     id BIGSERIAL PRIMARY KEY,
     student_id BIGINT NOT NULL,
     course_id BIGINT NOT NULL,
     amount INT NOT NULL,
     method VARCHAR(255),
     status VARCHAR(255),
     created_at TIMESTAMP DEFAULT now())`,
  `CREATE TABLE IF NOT EXISTS verification_codes (
     id BIGSERIAL PRIMARY KEY,
     user_id BIGINT NOT NULL,
     code VARCHAR(255) NOT NULL,
     type VARCHAR(255) NOT NULL,
     expires_at TIMESTAMP,
     is_used BOOLEAN DEFAULT false)`,
  `CREATE TABLE IF NOT EXISTS exams (
     id BIGSERIAL PRIMARY KEY,
     course_id BIGINT NOT NULL,
     title VARCHAR(255) NOT NULL,
     max_score INT DEFAULT 100)`,
];

const ADMIN_PATCHES = [
  `ALTER TABLE admins ADD COLUMN IF NOT EXISTS phone VARCHAR(20)`,
  `ALTER TABLE admins ALTER COLUMN email DROP NOT NULL`,
];

const TABLE_NAMES = [
  "roles", "course_categories", "users", "admins", "courses", "enrollments", "sections", "lessons",
  "materials", "assignments", "submissions", "comments", "course_assistants", "course_mentors",
  "payments", "verification_codes", "exams",
];

const DEFAULT_ROLES = ["student", "teacher", "mentor", "assistant"];

async function run(sql) {
  try {
    await pool.query(sql);
  } catch (err) {
    console.warn("Ogohlantirish:", err.message);
  }
}

async function ensureIdDefault(table) {
  const { rows } = await pool.query(
    `SELECT column_default, is_identity FROM information_schema.columns
     WHERE table_schema = 'public' AND table_name = $1 AND column_name = 'id'`,
    [table]
  );
  if (!rows.length || rows[0].column_default || rows[0].is_identity === "YES") return;

  const sequence = `${table}_id_seq`;
  await run(`CREATE SEQUENCE IF NOT EXISTS ${sequence} OWNED BY ${table}.id`);
  await run(`SELECT setval('${sequence}', COALESCE((SELECT MAX(id) FROM ${table}), 0) + 1, false)`);
  await run(`ALTER TABLE ${table} ALTER COLUMN id SET DEFAULT nextval('${sequence}')`);
}

async function ensureRole(name) {
  await run(
    `INSERT INTO roles (name)
     SELECT '${name}' WHERE NOT EXISTS (SELECT 1 FROM roles WHERE LOWER(name) = '${name}')`
  );
}

export async function migrate() {
  for (const sql of TABLES) await run(sql);
  for (const sql of ADMIN_PATCHES) await run(sql);
  for (const table of TABLE_NAMES) await ensureIdDefault(table);
  for (const role of DEFAULT_ROLES) await ensureRole(role);
}
