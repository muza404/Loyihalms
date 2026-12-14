import { str } from "../middlewares/validate.js";

export const USER_FIELDS = {
  full_name: str({ required: true, min: 3, alias: "fullname" }),
  phone: { type: "phone", required: true },
  email: { type: "email" },
  password: { type: "password", required: true },
  avatar: str(),
  is_active: { type: "boolean" },
  is_verified: { type: "boolean" },
};
