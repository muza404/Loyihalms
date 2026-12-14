import { createRouter } from "../core/base.router.js";
import { str, fk } from "../middlewares/validate.js";
import controller from "../controllers/courseAssistants.js";

export default createRouter(controller, {
  course_id: fk(),
  assistant_id: fk(),
});
