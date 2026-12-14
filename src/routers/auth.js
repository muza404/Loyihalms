import { Router } from "express";
import controller from "../controllers/auth.js";
import { validate } from "../middlewares/validate.js";
import { USER_FIELDS } from "../utils/userFields.js";

const router = Router();

router.post(
  "/register",
  validate({
    full_name: USER_FIELDS.full_name,
    phone: USER_FIELDS.phone,
    email: USER_FIELDS.email,
    password: USER_FIELDS.password,
  }),
  controller.register
);

router.post(
  "/login",
  validate({
    phone: { type: "phone" },
    email: { type: "email" },
    password: { type: "password", required: true },
  }),
  controller.login
);

export default router;
