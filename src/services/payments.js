import { BaseService } from "../core/base.service.js";

export default new BaseService("payments", {
  label: "Payment",
  refs: { student_id: "users", course_id: "courses" },
  defaults: { status: "pending", created_at: () => new Date() },
});
