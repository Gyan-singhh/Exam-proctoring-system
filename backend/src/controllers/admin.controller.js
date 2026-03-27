import { pool } from "../config/db.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { AsyncHandler } from "../utils/AsyncHandler.js";

const getAllCandidates = AsyncHandler(async (req, res) => {
  const result = await pool.query(`
      SELECT 
        es.id AS session_id,
        u.name,
        u.email,
        e.title AS exam_title,
        es.status,
        er.score,
        er.correct_answers,
        er.total_questions,
        es.start_time,
        es.end_time
      FROM exam_sessions es
      JOIN users u ON es.user_id = u.id
      JOIN exams e ON es.exam_id = e.id
      LEFT JOIN exam_results er ON er.session_id = es.id
      ORDER BY es.created_at DESC
    `);

  return res.json(new ApiResponse(200, result.rows, ""));
});

const getCandidateDetails = AsyncHandler(async (req, res) => {
  const { sessionId } = req.params;

  const result = await pool.query(
    `
      SELECT 
        es.id AS session_id,
        u.name,
        u.email,
        e.title AS exam_title,
        er.score,
        er.correct_answers,
        er.total_questions,
        es.status,
        es.start_time,
        es.end_time
      FROM exam_sessions es
      JOIN users u ON es.user_id = u.id
      JOIN exams e ON es.exam_id = e.id
      LEFT JOIN exam_results er ON er.session_id = es.id
      WHERE es.id = $1
      `,
    [sessionId],
  );

  const violations = await pool.query(
    `
      SELECT *
      FROM violations
      WHERE session_id = $1
      ORDER BY detected_at DESC
      `,
    [sessionId],
  );

  res.json(
    new ApiResponse(200, {
      candidate: result.rows[0],
      violations: violations.rows,
    }),
  );
});

const getExamCandidates = AsyncHandler(async (req, res) => {
  const { examId } = req.params;

  const result = await pool.query(
    `
      SELECT 
        es.id AS session_id,
        u.name,
        u.email,
        es.status,
        es.start_time,
        es.end_time,
        er.score,
        er.correct_answers,
        er.total_questions,
        (
          SELECT COUNT(*) 
          FROM violations v 
          WHERE v.session_id = es.id
        ) AS violation_count
      FROM exam_sessions es
      JOIN users u ON es.user_id = u.id
      LEFT JOIN exam_results er ON er.session_id = es.id
      WHERE es.exam_id = $1
      ORDER BY es.created_at DESC
      `,
    [examId],
  );

  res.json(result.rows);
});

const getSessionDetails = AsyncHandler(async (req, res) => {
  const { sessionId } = req.params;

  const candidate = await pool.query(
    `
      SELECT 
        es.id AS session_id,
        u.name,
        u.email,
        e.title AS exam_title,
        es.status,
        es.start_time,
        es.end_time,
        er.score,
        er.correct_answers,
        er.total_questions
      FROM exam_sessions es
      JOIN users u ON es.user_id = u.id
      JOIN exams e ON es.exam_id = e.id
      LEFT JOIN exam_results er ON er.session_id = es.id
      WHERE es.id = $1
      `,
    [sessionId],
  );

  const violations = await pool.query(
    `
      SELECT *
      FROM violations
      WHERE session_id = $1
      ORDER BY detected_at DESC
      `,
    [sessionId],
  );

  res.json({
    candidate: candidate.rows[0],
    violations: violations.rows,
  });
});

export {
  getAllCandidates,
  getCandidateDetails,
  getExamCandidates,
  getSessionDetails,
};
