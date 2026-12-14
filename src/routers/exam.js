import { createRouter } from "../core/base.router.js";
import { str, fk } from "../middlewares/validate.js";
import controller from "../controllers/exam.js";

export default createRouter(controller, {
  course_id: fk(),
  title: str({ required: true, min: 2 }),
  max_score: { type: "intn" },
});
