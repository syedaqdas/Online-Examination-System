const express = require("express");
const { pool } = require("../config/db");
const { authenticate, authorize } = require("../middleware/auth");
const asyncHandler = require("../utils/asyncHandler");

const router = express.Router();

router.use(authenticate, authorize("student"));

router.get(
  "/exams",
  asyncHandler(async (req, res) => {
    const [exams] = await pool.execute(
      `SELECT e.id, e.title, e.subject, e.description, e.duration_minutes, e.total_marks,
              COUNT(q.id) AS question_count
       FROM exams e
       LEFT JOIN questions q ON q.exam_id = e.id
       WHERE e.status = 'published'
       GROUP BY e.id
       ORDER BY e.created_at DESC`
    );

    return res.json({ exams });
  })
);

router.get(
  "/exams/:examId",
  asyncHandler(async (req, res) => {
    const examId = Number(req.params.examId);
    const [exams] = await pool.execute(
      `SELECT id, title, subject, description, duration_minutes, total_marks
       FROM exams WHERE id = ? AND status = 'published' LIMIT 1`,
      [examId]
    );

    if (!exams[0]) {
      return res.status(404).json({ message: "Exam not found or not published." });
    }

    const [questions] = await pool.execute(
      `SELECT id, question_text, option_a, option_b, option_c, option_d
       FROM questions WHERE exam_id = ? ORDER BY id`,
      [examId]
    );

    return res.json({ exam: { ...exams[0], questions } });
  })
);

router.post(
  "/exams/:examId/submit",
  asyncHandler(async (req, res) => {
    const examId = Number(req.params.examId);
    const answers = Array.isArray(req.body.answers) ? req.body.answers : [];

    const [exams] = await pool.execute(
      "SELECT id, title FROM exams WHERE id = ? AND status = 'published' LIMIT 1",
      [examId]
    );

    if (!exams[0]) {
      return res.status(404).json({ message: "Exam not found or not published." });
    }

    const [questions] = await pool.execute(
      "SELECT id, correct_option FROM questions WHERE exam_id = ? ORDER BY id",
      [examId]
    );

    if (questions.length === 0) {
      return res.status(400).json({ message: "This exam does not have any questions." });
    }

    const normalizedAnswers = new Map(
      answers.map((answer) => [Number(answer.questionId), String(answer.option || "").toUpperCase()])
    );

    const score = questions.reduce((total, question) => {
      return total + (normalizedAnswers.get(question.id) === question.correct_option ? 1 : 0);
    }, 0);

    const percentage = Number(((score / questions.length) * 100).toFixed(2));

    const [result] = await pool.execute(
      `INSERT INTO results
         (student_id, exam_id, score, total_questions, percentage, answers)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [
        req.user.id,
        examId,
        score,
        questions.length,
        percentage,
        JSON.stringify(answers)
      ]
    );

    return res.status(201).json({
      message: "Exam submitted successfully.",
      result: {
        id: result.insertId,
        examTitle: exams[0].title,
        score,
        totalQuestions: questions.length,
        percentage
      }
    });
  })
);

router.get(
  "/results",
  asyncHandler(async (req, res) => {
    const [results] = await pool.execute(
      `SELECT r.id, r.score, r.total_questions, r.percentage, r.submitted_at,
              e.id AS exam_id, e.title AS exam_title, e.subject
       FROM results r
       JOIN exams e ON e.id = r.exam_id
       WHERE r.student_id = ?
       ORDER BY r.submitted_at DESC`,
      [req.user.id]
    );

    return res.json({ results });
  })
);

module.exports = router;
