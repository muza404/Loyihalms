import { createRouter } from "../core/base.router.js";
import { str, fk } from "../middlewares/validate.js";
import controller from "../controllers/sections.js";

export default createRouter(controller, {
  course_id: fk(),
  title: str({ required: true, min: 2 }),
  order_number: { type: "intn" },
});
