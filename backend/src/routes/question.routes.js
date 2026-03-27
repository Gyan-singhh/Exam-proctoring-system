import express from "express";
import {
  createQuestion,
  deleteQuestion,
} from "../controllers/question.controller.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.delete("/:questionId", authMiddleware, deleteQuestion);

router.post("/:examId", authMiddleware, createQuestion);

export default router;
