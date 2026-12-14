import { createRouter } from "../core/base.router.js";
import { str, fk } from "../middlewares/validate.js";
import controller from "../controllers/payments.js";

export default createRouter(controller, {
  student_id: fk(),
  course_id: fk(),
  amount: { type: "intn", required: true },
  method: str({ max: 50 }),
  status: str({ max: 50 }),
});
