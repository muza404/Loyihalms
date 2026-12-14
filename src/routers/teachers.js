import { createRouter } from "../core/base.router.js";
import { USER_FIELDS } from "../utils/userFields.js";
import controller from "../controllers/teachers.js";

export default createRouter(controller, { ...USER_FIELDS });
