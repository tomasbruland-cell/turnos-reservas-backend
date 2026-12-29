import { Router } from "express";
import { renderServices } from "../controllers/views.controller.js";

const router = Router();

router.get("/", renderServices);

export default router;