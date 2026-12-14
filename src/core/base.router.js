import { Router } from "express";
import { validate, validateId } from "../middlewares/validate.js";

export function createRouter(controller, schema, addRoutes) {
  const router = Router();
  if (addRoutes) addRoutes(router);
  router.post("/", validate(schema), controller.create);
  router.get("/", controller.getAll);
  router.get("/all", controller.getAll);
  router.get("/:id", validateId, controller.getById);
  router.put("/:id", validateId, validate(schema, { partial: true }), controller.update);
  router.delete("/:id", validateId, controller.delete);
  return router;
}
