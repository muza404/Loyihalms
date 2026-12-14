import { createRouter } from "../core/base.router.js";
import { str } from "../middlewares/validate.js";
import controller from "../controllers/roles.js";

export default createRouter(controller, {
  name: str({ required: true, min: 2, max: 50 }),
});
