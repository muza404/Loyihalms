import { createRouter } from "../core/base.router.js";
import { str } from "../middlewares/validate.js";
import controller from "../controllers/admins.js";

export default createRouter(controller, {
  full_name: str({ required: true, min: 3, alias: "fullname" }),
  phone: { type: "phone", required: true },
  email: { type: "email" },
  password: { type: "password", required: true },
});
