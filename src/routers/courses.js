import { createRouter } from "../core/base.router.js";
import { str, fk } from "../middlewares/validate.js";
import controller from "../controllers/courses.js";

export default createRouter(
  controller,
  {
    category_id: fk(),
    title: str({ required: true, min: 2 }),
    description: str(),
    price: { type: "intn" },
    status: str({ max: 50 }),
  },
  (router) => router.get("/top", controller.top)
);
