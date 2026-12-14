import { createRouter } from "../core/base.router.js";
import { str, fk } from "../middlewares/validate.js";
import controller from "../controllers/lessons.js";

export default createRouter(controller, {
  section_id: fk(),
  title: str({ required: true, min: 2 }),
  video_url: { type: "url" },
  order_number: { type: "intn" },
});
