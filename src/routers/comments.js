import { createRouter } from "../core/base.router.js";
import { str, fk } from "../middlewares/validate.js";
import controller from "../controllers/comments.js";

export default createRouter(controller, {
  user_id: fk(),
  lesson_id: fk(),
  parent_id: { type: "int" },
  text: { type: "string", required: true, min: 1, max: 5000 },
});
