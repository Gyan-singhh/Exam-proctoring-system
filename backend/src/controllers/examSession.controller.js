import { pool } from "../config/db.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { AsyncHandler } from "../utils/AsyncHandler.js";

const createExamSession = AsyncHandler(async (req, res) => {
  if (req.user.role !== "student") {
    throw new ApiError(403, "Only students can attend exams");
  }

  const { examId } = req.params;

  const existing = await pool.query(
    `
      SELECT * FROM exam_sessions
      WHERE user_id = $1 AND exam_id = $2
      ORDER BY created_at DESC
      LIMIT 1
      `,
    [req.user.id, examId],
  );

  if (existing.rows.length) {
    const session = existing.rows[0];

    if (session.status === "active") {
      return res.json(new ApiResponse(200, session, "Exam resumed"));
    }

    if (session.status === "completed") {
      throw new ApiError(403, "You have already submitted this exam");
    }
  }

  const created = await pool.query(
    `
      INSERT INTO exam_sessions (user_id, exam_id, start_time, status)
      VALUES ($1, $2, NOW(), 'active')
      RETURNING *
      `,
    [req.user.id, examId],
  );

  res.status(201).json(new ApiResponse(201, created.rows[0], "Exam started"));
});

const getExamSessionQuestions = AsyncHandler(async (req, res) => {
  const { sessionId } = req.params;

  const session = await pool.query(
    `SELECT * FROM exam_sessions WHERE id = $1 AND user_id = $2`,
    [sessionId, req.user.id],
  );

  if (!session.rows.length) {
    throw new ApiError(404, "Session not found");
  }

  if (session.rows[0].status !== "active") {
    throw new ApiError(400, "Exam not active");
  }

  const duration = await pool.query(
    `SELECT duration FROM exams WHERE id = $1`,
    [session.rows[0].exam_id],
  );

  const remainingMinutes = Math.max(
    0,
    duration.rows[0].duration -
      (Date.now() - new Date(session.rows[0].created_at)) / (1000 * 60),
  );
  
  const questions = await pool.query(
    `
      SELECT 
        q.id AS question_id,
        q.question_text,
        json_agg(
          json_build_object(
            'id', o.id,
            'option_text', o.option_text
          )
        ) AS options
      FROM questions q
      JOIN options o ON o.question_id = q.id
      WHERE q.exam_id = $1
      GROUP BY q.id
      `,
    [session.rows[0].exam_id],
  );

  res.json(
    new ApiResponse(200, {
      remainingMinutes: remainingMinutes,
      questions: questions.rows,
    }),
  );
});

const submitAnswers = AsyncHandler(async (req, res) => {
  const { sessionId } = req.params;
  const { questionId, optionId } = req.body;

  const correct = await pool.query(
    `
      SELECT is_correct FROM options
      WHERE id = $1
      `,
    [optionId],
  );

  const isCorrect = correct.rows[0]?.is_correct || false;

  const result = await pool.query(
    `
      INSERT INTO exam_answers (session_id, question_id, selected_option_id, is_correct)
      VALUES ($1, $2, $3, $4)
      ON CONFLICT (session_id, question_id)
      DO UPDATE SET selected_option_id = $3, is_correct = $4 RETURNING *
      `,
    [sessionId, questionId, optionId, isCorrect],
  );

  res.json(new ApiResponse(200, result.rows[0], "Answer saved"));
});

const submitExam = AsyncHandler(async (req, res) => {
  const { sessionId } = req.params;

  const session = await pool.query(
    `SELECT status FROM exam_sessions WHERE id = $1`,
    [sessionId],
  );

  if (!session.rows.length) {
    throw new ApiError(404, "Session not found");
  }

  if (session.rows[0].status !== "active") {
    throw new ApiError(400, "Exam already submitted");
  }

  const stats = await pool.query(
    `
      SELECT
        COUNT(*) AS total,
        COUNT(*) FILTER (WHERE is_correct = true) AS correct
      FROM exam_answers
      WHERE session_id = $1
      `,
    [sessionId],
  );

  const total = Number(stats.rows[0].total);
  const correct = Number(stats.rows[0].correct);

  await pool.query(
    `
      UPDATE exam_sessions
      SET status = 'completed', end_time = NOW()
      WHERE id = $1 AND status = 'active' 
      `,
    [sessionId],
  );

  const result = await pool.query(
    `
      INSERT INTO exam_results (session_id, total_questions, correct_answers, score)
      VALUES ($1, $2, $3, $4)
      ON CONFLICT (session_id) DO NOTHING
      RETURNING *
      `,
    [sessionId, total, correct, correct],
  );

  res.json(new ApiResponse(200, result.rows[0], "Exam submitted"));
});

export {
  createExamSession,
  getExamSessionQuestions,
  submitAnswers,
  submitExam,
};
