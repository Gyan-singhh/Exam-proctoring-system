import express from "express";
import {
  authMiddleware,
  adminMiddleware,
} from "../middlewares/auth.middleware.js";
import {
  getAllCandidates,
  getCandidateDetails,
  getExamCandidates,
  getSessionDetails,
} from "../controllers/admin.controller.js";

const router = express.Router();

router.use(authMiddleware, adminMiddleware);

router.get("/candidates", getAllCandidates);

router.get("/candidates/:sessionId", getCandidateDetails);

router.get("/exam/:examId/candidates", getExamCandidates);

router.get("/session/:sessionId", getSessionDetails);

export default router;
