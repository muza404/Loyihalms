import { createRouter } from "../core/base.router.js";
import { str, fk } from "../middlewares/validate.js";
import controller from "../controllers/enrollments.js";

export default createRouter(controller, {
  student_id: fk(),
  course_id: fk(),
});
