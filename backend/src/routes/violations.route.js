import express from "express";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import {
  tabViolationHandler,
  keyViolationHandler,
  imageViolationHandler,
} from "../controllers/violation.controller.js";

const router = express.Router();

router.post("/tab", authMiddleware, tabViolationHandler);

router.post("/key", authMiddleware, keyViolationHandler);

router.post("/image", authMiddleware, imageViolationHandler);

export default router;
