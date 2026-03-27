import express from "express";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import {
  getExams,
  createExam,
  getExamById,
  deleteExamById,
  publishExam,
} from "../controllers/exam.controller.js";

const router = express.Router();

router.post("/", authMiddleware, createExam);

router.get("/", authMiddleware, getExams);

router.patch("/:examId/publish", authMiddleware, publishExam);

router.get("/:examId", authMiddleware, getExamById);

router.delete("/:examId", authMiddleware, deleteExamById);

export default router;
