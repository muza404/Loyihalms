import { BaseService } from "../core/base.service.js";

export default new BaseService("lessons", {
  label: "Lesson",
  refs: { section_id: "sections" },
  unique: [["section_id", "title"]],
  children: [
    ["materials", "lesson_id"],
    ["assignments", "lesson_id"],
    ["comments", "lesson_id"],
  ],
});
