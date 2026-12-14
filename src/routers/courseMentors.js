import { createRouter } from "../core/base.router.js";
import { str, fk } from "../middlewares/validate.js";
import controller from "../controllers/courseMentors.js";

export default createRouter(controller, {
  course_id: fk(),
  mentor_id: fk(),
});
