import { BaseService } from "../core/base.service.js";

export default new BaseService("assignments", {
  label: "Task",
  refs: { lesson_id: "lessons" },
  unique: [["lesson_id", "title"]],
  children: [["submissions", "assignment_id"]],
});
