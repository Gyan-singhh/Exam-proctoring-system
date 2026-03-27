import { pool } from "../config/db.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { AsyncHandler } from "../utils/AsyncHandler.js";

const getExams = AsyncHandler(async (req, res) => {
  let query;
  let values = [];

  if (req.user.role === "admin") {
    query = `
        SELECT * FROM exams
        WHERE created_by = $1
        ORDER BY created_at DESC
      `;
    values = [req.user.id];
  } else {
    query = `
        SELECT * FROM exams
        WHERE is_published = true
        ORDER BY created_at DESC
      `;
  }

  const result = await pool.query(query, values);
  res.json(new ApiResponse(200, result.rows));
});

const createExam = AsyncHandler(async (req, res) => {
  if (req.user.role !== "admin") {
    throw new ApiError(403, "Forbidden");
  }

  const { title, description, duration } = req.body;

  const result = await pool.query(
    `
      INSERT INTO exams (title, description, duration, created_by)
      VALUES ($1, $2, $3, $4)
      RETURNING *
      `,
    [title, description, duration, req.user.id],
  );

  res.status(201).json(new ApiResponse(201, result.rows[0], "Exam created"));
});

const getExamById = AsyncHandler(async (req, res) => {
  const { examId } = req.params;

  const examResult = await pool.query(
    `SELECT id, title, description, duration, created_at
     FROM exams
     WHERE id = $1`,
    [examId],
  );

  if (examResult.rows.length === 0) {
    throw new ApiError(404, "Exam not found");
  }

  const questionsResult = await pool.query(
    `SELECT 
        q.id AS question_id,
        q.question_text,
        o.id AS option_id,
        o.option_text
     FROM questions q
     JOIN options o ON o.question_id = q.id
     WHERE q.exam_id = $1
     ORDER BY q.created_at`,
    [examId],
  );

  const questionsMap = {};

  for (const row of questionsResult.rows) {
    if (!questionsMap[row.question_id]) {
      questionsMap[row.question_id] = {
        id: row.question_id,
        question_text: row.question_text,
        options: [],
      };
    }

    questionsMap[row.question_id].options.push({
      id: row.option_id,
      option_text: row.option_text,
    });
  }

  res.json(
    new ApiResponse(200, {
      exam: examResult.rows[0],
      questions: Object.values(questionsMap),
    }),
  );
});

const deleteExamById = AsyncHandler(async (req, res) => {
  if (req.user.role !== "admin") {
    throw new ApiError(403, "Only admin can delete exams");
  }

  const { examId } = req.params;

  const deleted = await pool.query(
    `
      DELETE FROM exams
      WHERE id = $1 AND created_by = $2
      RETURNING *
      `,
    [examId, req.user.id],
  );

  if (!deleted.rows.length) {
    throw new ApiError(404, "Exam not found");
  }

  res.json(new ApiResponse(200, null, "Exam deleted successfully"));
});

const publishExam = AsyncHandler(async (req, res) => {
  if (req.user.role !== "admin") {
    throw new ApiError(403, "Only admin can publish exams");
  }

  const { examId } = req.params;
  const { is_published } = req.body;
  const updated = await pool.query(
    `
      UPDATE exams
      SET is_published = $1
      WHERE id = $2 AND created_by = $3
      RETURNING *
      `,
    [is_published, examId, req.user.id],
  );

  if (!updated.rows.length) {
    throw new ApiError(404, "Exam not found");
  }

  res.json(new ApiResponse(200, updated.rows[0], "Exam status updated"));
});

export { getExams, createExam, getExamById, deleteExamById, publishExam };
