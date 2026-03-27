import express from "express";
import {
  createExamSession,
  getExamSessionQuestions,
  submitAnswers,
  submitExam,
} from "../controllers/examSession.controller.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import { enforceExamTime } from "../middlewares/sessionExpiry.middleware.js";

const router = express.Router();

router.post("/:examId/start", authMiddleware, createExamSession);

router.get(
  "/:sessionId/questions",
  authMiddleware,
  enforceExamTime,
  getExamSessionQuestions,
);

router.post(
  "/:sessionId/answer",
  authMiddleware,
  enforceExamTime,
  submitAnswers,
);

router.post("/:sessionId/submit", authMiddleware, enforceExamTime, submitExam);

export default router;
