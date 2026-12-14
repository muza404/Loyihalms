import { BaseService } from "../core/base.service.js";
import roles from "./roles.js";
import { USER_SELECT, USER_CHILDREN } from "./users.js";

export default new BaseService("users", {
  label: "Teacher",
  unique: [["phone"], ["email"]],
  passwordColumn: "password_hash",
  defaults: { is_active: true, is_verified: false },
  select: USER_SELECT,
  orderBy: "u.id",
  idColumn: "u.id",
  scope: "role_id = (SELECT id FROM roles WHERE LOWER(name) = 'teacher' LIMIT 1)",
  children: USER_CHILDREN,
  beforeCreate: async (data) => ({ ...data, role_id: await roles.idByName("teacher") }),
});
