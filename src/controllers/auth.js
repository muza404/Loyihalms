import service from "../services/auth.js";
import { sendError } from "../utils/errors.js";

class AuthController {
  register = async (req, res) => {
    try {
      await service.register(req.body);
      res.status(201).json({ status: 201, message: "Registered" });
    } catch (err) {
      sendError(res, err, "User");
    }
  };

  login = async (req, res) => {
    try {
      if (!req.body.phone && !req.body.email) {
        return res.status(400).json({ status: 400, message: "phone or email is required" });
      }
      const data = await service.login(req.body);
      if (!data) {
        return res.status(401).json({ status: 401, message: "Phone/email or password is incorrect" });
      }
      res.status(200).json({ status: 200, message: "Login successful", ...data });
    } catch (err) {
      sendError(res, err, "User");
    }
  };
}

export default new AuthController();
