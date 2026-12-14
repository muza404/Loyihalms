import { BaseService } from "../core/base.service.js";

export default new BaseService("exams", {
  label: "Exam",
  refs: { course_id: "courses" },
  unique: [["course_id", "title"]],
  defaults: { max_score: 100 },
});
