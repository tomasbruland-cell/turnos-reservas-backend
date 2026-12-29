import { Router } from "express";
import {
  getServices,
  getServiceById,
  createService,
  updateService,
  deleteService,
} from "../controllers/services.controller.js";
import { validate } from "../middlewares/validate.middleware.js";
import {
  createServiceSchema,
  updateServiceSchema,
} from "../validations/service.validation.js";

const router = Router();

router.get("/", getServices);
router.get("/:id", getServiceById);
router.post("/", validate(createServiceSchema), createService);
router.put("/:id", validate(updateServiceSchema), updateService);
router.delete("/:id", deleteService);

export default router;