import { BaseService } from "../core/base.service.js";

export default new BaseService("course_assistants", {
  label: "Course assistant",
  refs: { course_id: "courses", assistant_id: "users" },
  unique: [["course_id", "assistant_id"]],
});
