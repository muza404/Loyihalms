import { createRouter } from "../core/base.router.js";
import { str, fk } from "../middlewares/validate.js";
import controller from "../controllers/submissions.js";

export default createRouter(controller, {
  assignment_id: fk(),
  student_id: fk(),
  file_url: { type: "url" },
  score: { type: "intn" },
  status: str({ max: 50 }),
});
