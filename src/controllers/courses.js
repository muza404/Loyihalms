import { BaseController } from "../core/base.controller.js";
import service from "../services/courses.js";
import { sendError } from "../utils/errors.js";

class CoursesController extends BaseController {
  top = async (req, res) => {
    try {
      const limit = Math.min(Math.max(Number.parseInt(req.query.limit, 10) || 3, 1), 100);
      const data = await this.service.top(limit);
      res.status(200).json({ status: 200, count: data.length, data });
    } catch (err) {
      sendError(res, err, this.label);
    }
  };
}

export default new CoursesController(service);
