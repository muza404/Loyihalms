import { createRouter } from "../core/base.router.js";
import { str, fk } from "../middlewares/validate.js";
import controller from "../controllers/tasks.js";

export default createRouter(controller, {
  lesson_id: fk(),
  title: str({ required: true, min: 2 }),
  description: { type: "string", max: 5000 },
  deadline: { type: "datetime" },
  max_score: { type: "intn" },
});
