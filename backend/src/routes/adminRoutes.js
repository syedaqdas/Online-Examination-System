const express = require("express");
const bcrypt = require("bcryptjs");
const { pool } = require("../config/db");
const { authenticate, authorize } = require("../middleware/auth");
const asyncHandler = require("../utils/asyncHandler");

const router = express.Router();

router.use(authenticate, authorize("admin"));

router.get(
  "/dashboard",
  asyncHandler(async (req, res) => {
    const [[students], [exams], [questions], [results]] = await Promise.all([
      pool.execute("SELECT COUNT(*) AS count FROM users WHERE role = 'student'"),
      pool.execute("SELECT COUNT(*) AS count FROM exams"),
      pool.execute("SELECT COUNT(*) AS count FROM questions"),
      pool.execute("SELECT COUNT(*) AS count FROM results")
    ]);

    return res.json({
      metrics: {
        students: students[0].count,
        exams: exams[0].count,
        questions: questions[0].count,
        results: results[0].count
      }
    });
  })
);

router.get(
  "/students",
  asyncHandler(async (req, res) => {
    const [students] = await pool.execute(
      `SELECT id, name, email, course, created_at
       FROM users WHERE role = 'student' ORDER BY created_at DESC`
    );
    return res.json({ students });
  })
);

router.post(
  "/students",
  asyncHandler(async (req, res) => {
    const name = String(req.body.name || "").trim();
    const email = String(req.body.email || "").trim().toLowerCase();
    const password = String(req.body.password || "");
    const course = String(req.body.course || "").trim();

    if (!name || !email.includes("@") || password.length < 6 || !course) {
      return res.status(400).json({
        message: "Name, valid email, course, and a password of at least 6 characters are required."
      });
    }

    const passwordHash = await bcrypt.hash(password, 12);
    const [result] = await pool.execute(
      `INSERT INTO users (name, email, password_hash, role, course)
       VALUES (?, ?, ?, 'student', ?)`,
      [name, email, passwordHash, course]
    );

    return res.status(201).json({
      message: "Student created successfully.",
      student: { id: result.insertId, name, email, course }
    });
  })
);

router.get(
  "/exams",
  asyncHandler(async (req, res) => {
    const [exams] = await pool.execute(
      `SELECT e.id, e.title, e.subject, e.description, e.duration_minutes,
              e.total_marks, e.status, e.created_at, COUNT(q.id) AS question_count
       FROM exams e
       LEFT JOIN questions q ON q.exam_id = e.id
       GROUP BY e.id
       ORDER BY e.created_at DESC`
    );
    return res.json({ exams });
  })
);

router.post(
  "/exams",
  asyncHandler(async (req, res) => {
    const title = String(req.body.title || "").trim();
    const subject = String(req.body.subject || "").trim();
    const description = String(req.body.description || "").trim();
    const durationMinutes = Number(req.body.durationMinutes);
    const totalMarks = Number(req.body.totalMarks);

    if (!title || !subject || durationMinutes <= 0 || totalMarks <= 0) {
      return res.status(400).json({
        message: "Title, subject, positive duration, and positive total marks are required."
      });
    }

    const [result] = await pool.execute(
      `INSERT INTO exams
         (title, subject, description, duration_minutes, total_marks, status, created_by)
       VALUES (?, ?, ?, ?, ?, 'draft', ?)`,
      [title, subject, description, durationMinutes, totalMarks, req.user.id]
    );

    return res.status(201).json({
      message: "Exam created successfully.",
      exam: { id: result.insertId, title, subject, status: "draft" }
    });
  })
);

router.patch(
  "/exams/:examId/status",
  asyncHandler(async (req, res) => {
    const examId = Number(req.params.examId);
    const status = String(req.body.status || "").toLowerCase();

    if (!["draft", "published"].includes(status)) {
      return res.status(400).json({ message: "Status must be draft or published." });
    }

    const [result] = await pool.execute("UPDATE exams SET status = ? WHERE id = ?", [status, examId]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Exam not found." });
    }

    return res.json({ message: `Exam marked as ${status}.` });
  })
);

router.post(
  "/exams/:examId/questions",
  asyncHandler(async (req, res) => {
    const examId = Number(req.params.examId);
    const questionText = String(req.body.questionText || "").trim();
    const options = ["A", "B", "C", "D"].map((key) => String(req.body[`option${key}`] || "").trim());
    const correctOption = String(req.body.correctOption || "").toUpperCase();

    if (!questionText || options.some((option) => !option) || !["A", "B", "C", "D"].includes(correctOption)) {
      return res.status(400).json({
        message: "Question text, four options, and a valid correct option are required."
      });
    }

    const [result] = await pool.execute(
      `INSERT INTO questions
         (exam_id, question_text, option_a, option_b, option_c, option_d, correct_option)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [examId, questionText, ...options, correctOption]
    );

    return res.status(201).json({
      message: "Question added successfully.",
      question: { id: result.insertId, examId, questionText, correctOption }
    });
  })
);

router.get(
  "/results",
  asyncHandler(async (req, res) => {
    const [results] = await pool.execute(
      `SELECT r.id, r.score, r.total_questions, r.percentage, r.submitted_at,
              u.name AS student_name, u.email AS student_email,
              e.title AS exam_title, e.subject
       FROM results r
       JOIN users u ON u.id = r.student_id
       JOIN exams e ON e.id = r.exam_id
       ORDER BY r.submitted_at DESC`
    );
    return res.json({ results });
  })
);

module.exports = router;
