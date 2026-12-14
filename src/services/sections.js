import { BaseService } from "../core/base.service.js";

export default new BaseService("sections", {
  label: "Section",
  refs: { course_id: "courses" },
  unique: [["course_id", "title"]],
  children: [["lessons", "section_id"]],
});
