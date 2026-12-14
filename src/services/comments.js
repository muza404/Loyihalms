import { BaseService } from "../core/base.service.js";

export default new BaseService("comments", {
  label: "Comment",
  refs: { user_id: "users", lesson_id: "lessons", parent_id: "comments" },
  defaults: { created_at: () => new Date() },
  children: [["comments", "parent_id"]],
});
