import { BaseService } from "../core/base.service.js";

export default new BaseService("enrollments", {
  label: "Enrollment",
  refs: { student_id: "users", course_id: "courses" },
  unique: [["student_id", "course_id"]],
  defaults: { enrolled_at: () => new Date() },
});
