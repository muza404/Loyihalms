import { BaseService } from "../core/base.service.js";

export default new BaseService("submissions", {
  label: "Submission",
  refs: { assignment_id: "assignments", student_id: "users" },
  unique: [["assignment_id", "student_id"]],
  defaults: { status: "pending" },
});
