import { BaseService } from "../core/base.service.js";

export const USER_SELECT = "SELECT u.*, r.name AS role_name FROM users u LEFT JOIN roles r ON r.id = u.role_id";

export const USER_CHILDREN = [
  ["enrollments", "student_id"],
  ["payments", "student_id"],
  ["submissions", "student_id"],
  ["comments", "user_id"],
  ["course_assistants", "assistant_id"],
  ["course_mentors", "mentor_id"],
  ["verification_codes", "user_id"],
];

export default new BaseService("users", {
  label: "User",
  refs: { role_id: "roles" },
  unique: [["phone"], ["email"]],
  passwordColumn: "password_hash",
  defaults: { is_active: true, is_verified: false },
  select: USER_SELECT,
  orderBy: "u.id",
  idColumn: "u.id",
  children: USER_CHILDREN,
});
