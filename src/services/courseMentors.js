import { BaseService } from "../core/base.service.js";

export default new BaseService("course_mentors", {
  label: "Course mentor",
  refs: { course_id: "courses", mentor_id: "users" },
  unique: [["course_id", "mentor_id"]],
});
