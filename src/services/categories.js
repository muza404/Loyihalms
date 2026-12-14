import { BaseService } from "../core/base.service.js";

export default new BaseService("course_categories", {
  label: "Category",
  unique: [["name"]],
  children: [["courses", "category_id"]],
});
