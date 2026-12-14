import { createRouter } from "../core/base.router.js";
import { fk } from "../middlewares/validate.js";
import { USER_FIELDS } from "../utils/userFields.js";
import controller from "../controllers/users.js";

export default createRouter(controller, { role_id: fk(), ...USER_FIELDS });
