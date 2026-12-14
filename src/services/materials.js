import { BaseService } from "../core/base.service.js";

export default new BaseService("materials", {
  label: "Material",
  refs: { lesson_id: "lessons" },
  unique: [["lesson_id", "title"]],
});
