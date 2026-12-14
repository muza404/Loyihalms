import { BaseService } from "../core/base.service.js";

export default new BaseService("admins", {
  label: "Admin",
  unique: [["phone"], ["email"]],
  defaults: { created_at: () => new Date() },
});
