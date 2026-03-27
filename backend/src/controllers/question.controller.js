import { pool } from "../config/db.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { AsyncHandler } from "../utils/AsyncHandler.js";

const createQuestion = AsyncHandler(async (req, res) => {
  const { examId } = req.params;
  const { question_text, options } = req.body;

  if (!question_text || !Array.isArray(options) || options.length !== 4) {
    throw new ApiError(400, "Invalid question payload");
  }

  const correctCount = options.filter((o) => o.is_correct).length;
  if (correctCount !== 1) {
    throw new ApiError(400, "Exactly one correct option is required");
  }

  const exam = await pool.query(`SELECT created_by FROM exams WHERE id = $1`, [
    examId,
  ]);

  if (exam.rows.length === 0) {
    throw new ApiError(404, "Exam not found");
  }

  if (exam.rows[0].created_by !== req.user.id) {
    throw new ApiError(403, "Not allowed");
  }

  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    const q = await client.query(
      `INSERT INTO questions (exam_id, question_text)
       VALUES ($1, $2)
       RETURNING id`,
      [examId, question_text],
    );

    const questionId = q.rows[0].id;

    for (const opt of options) {
      await client.query(
        `INSERT INTO options (question_id, option_text, is_correct)
         VALUES ($1, $2, $3)`,
        [questionId, opt.text, opt.is_correct],
      );
    }

    await client.query("COMMIT");

    return res.status(201).json(new ApiResponse(200, questionId));
  } catch (err) {
    await client.query("ROLLBACK");
    throw err;
  } finally {
    client.release();
  }
});

const deleteQuestion = AsyncHandler(async (req, res) => {
  const { questionId } = req.params;

  const result = await pool.query(
    `DELETE FROM questions WHERE id = $1 RETURNING id`,
    [questionId],
  );

  if (result.rows.length === 0) {
    throw new ApiError(404, "Question not found");
  }

  res.json(new ApiResponse(200, { id: result.rows[0].id }, "Question deleted"));
});

export { createQuestion, deleteQuestion };
