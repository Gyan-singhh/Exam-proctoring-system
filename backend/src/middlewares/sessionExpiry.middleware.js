import { pool } from "../config/db.js";
import { AsyncHandler } from "../utils/AsyncHandler.js";
import { submitExam } from "../controllers/examSession.controller.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { ApiError } from "../utils/ApiError.js";

export const enforceExamTime = AsyncHandler(async (req, res, next) => {
  const { sessionId } = req.params;
  const session = await pool.query(
    `
    SELECT es.start_time, es.status, e.duration
    FROM exam_sessions es
    JOIN exams e ON e.id = es.exam_id
    WHERE es.id = $1
    `,
    [sessionId],
  );

  if (!session.rows.length) {
    return res.json(new ApiError(404, "exam session not found"));
  }

  const row = session.rows[0];

  if (row.status !== "active") {
    return res.json(new ApiError(404, "exam is not active"));
  }

  const startTime = new Date(row.start_time);
  const duration = row.duration;
  const endTime = new Date(startTime.getTime() + duration * 60000);

  if (new Date() > endTime) {
 
    return await submitExam(req, res, next);
  }
  next();
});
