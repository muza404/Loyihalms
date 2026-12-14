import { createRouter } from "../core/base.router.js";
import { str, fk } from "../middlewares/validate.js";
import controller from "../controllers/materials.js";

export default createRouter(controller, {
  lesson_id: fk(),
  title: str({ required: true, min: 2 }),
  file_url: { type: "url" },
  type: str({ max: 50 }),
});
