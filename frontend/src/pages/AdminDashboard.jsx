import { BookOpenCheck, FileQuestion, Plus, Trophy, Upload, Users } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { apiRequest } from "../api/client";

const emptyStudent = { name: "", email: "", password: "", course: "" };
const emptyExam = { title: "", subject: "", description: "", durationMinutes: 30, totalMarks: 10 };
const emptyQuestion = {
  examId: "",
  questionText: "",
  optionA: "",
  optionB: "",
  optionC: "",
  optionD: "",
  correctOption: "A"
};

export default function AdminDashboard() {
  const [metrics, setMetrics] = useState({});
  const [students, setStudents] = useState([]);
  const [exams, setExams] = useState([]);
  const [results, setResults] = useState([]);
  const [studentForm, setStudentForm] = useState(emptyStudent);
  const [examForm, setExamForm] = useState(emptyExam);
  const [questionForm, setQuestionForm] = useState(emptyQuestion);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const loadData = useCallback(async () => {
    try {
      const [dashboardData, studentData, examData, resultData] = await Promise.all([
        apiRequest("/admin/dashboard"),
        apiRequest("/admin/students"),
        apiRequest("/admin/exams"),
        apiRequest("/admin/results")
      ]);
      setMetrics(dashboardData.metrics);
      setStudents(studentData.students);
      setExams(examData.exams);
      setResults(resultData.results);
      setQuestionForm((current) => ({
        ...current,
        examId: current.examId || String(examData.exams[0]?.id || "")
      }));
    } catch (requestError) {
      setError(requestError.message);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  function showSuccess(text) {
    setError("");
    setMessage(text);
    window.setTimeout(() => setMessage(""), 3000);
  }

  async function submitStudent(event) {
    event.preventDefault();
    try {
      const data = await apiRequest("/admin/students", {
        method: "POST",
        body: JSON.stringify(studentForm)
      });
      setStudentForm(emptyStudent);
      showSuccess(data.message);
      await loadData();
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  async function submitExam(event) {
    event.preventDefault();
    try {
      const data = await apiRequest("/admin/exams", {
        method: "POST",
        body: JSON.stringify(examForm)
      });
      setExamForm(emptyExam);
      showSuccess(data.message);
      await loadData();
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  async function submitQuestion(event) {
    event.preventDefault();
    try {
      const { examId, ...question } = questionForm;
      const data = await apiRequest(`/admin/exams/${examId}/questions`, {
        method: "POST",
        body: JSON.stringify(question)
      });
      setQuestionForm({ ...emptyQuestion, examId });
      showSuccess(data.message);
      await loadData();
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  async function updateStatus(exam) {
    try {
      const nextStatus = exam.status === "published" ? "draft" : "published";
      const data = await apiRequest(`/admin/exams/${exam.id}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status: nextStatus })
      });
      showSuccess(data.message);
      await loadData();
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  const metricCards = [
    { label: "Students", value: metrics.students || 0, icon: Users, color: "text-mint" },
    { label: "Exams", value: metrics.exams || 0, icon: BookOpenCheck, color: "text-amber" },
    { label: "Questions", value: metrics.questions || 0, icon: FileQuestion, color: "text-blue-300" },
    { label: "Results", value: metrics.results || 0, icon: Trophy, color: "text-coral" }
  ];

  return (
    <div>
      <div className="mb-7">
        <p className="text-xs font-black uppercase text-mint">Administration</p>
        <h1 className="mt-2 text-3xl font-black">Examination workspace</h1>
        <p className="mt-2 text-sm text-slate-400">
          Manage users, assessment content, publishing, and student performance.
        </p>
      </div>

      {message && <div className="mb-5 rounded-md border border-mint/40 bg-mint/10 p-3 text-mint">{message}</div>}
      {error && <div className="mb-5 rounded-md border border-coral/40 bg-coral/10 p-3 text-coral">{error}</div>}

      <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {metricCards.map(({ label, value, icon: Icon, color }) => (
          <article key={label} className="panel flex items-center justify-between p-4">
            <div>
              <p className="text-xs font-bold text-slate-400">{label}</p>
              <p className="mt-1 text-2xl font-black">{value}</p>
            </div>
            <Icon className={color} size={24} />
          </article>
        ))}
      </section>

      <section id="students" className="mt-6 grid gap-5 xl:grid-cols-[0.78fr_1.22fr]">
        <form className="panel p-5" onSubmit={submitStudent}>
          <div className="flex items-center gap-2">
            <Plus className="text-mint" size={19} />
            <h2 className="font-black">Add student</h2>
          </div>
          <div className="mt-5 space-y-3">
            {[
              ["name", "Full name", "text"],
              ["email", "Email", "email"],
              ["password", "Temporary password", "password"],
              ["course", "Course", "text"]
            ].map(([key, label, type]) => (
              <div key={key}>
                <label className="label" htmlFor={`student-${key}`}>{label}</label>
                <input
                  id={`student-${key}`}
                  className="field"
                  type={type}
                  required
                  value={studentForm[key]}
                  onChange={(event) => setStudentForm({ ...studentForm, [key]: event.target.value })}
                />
              </div>
            ))}
          </div>
          <button className="button-primary mt-5 w-full"><Plus size={17} />Create student</button>
        </form>

        <div className="panel min-w-0 overflow-hidden">
          <div className="border-b border-line p-5">
            <h2 className="font-black">Students</h2>
            <p className="mt-1 text-sm text-slate-400">Accounts that can access published exams.</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[620px] text-left text-sm">
              <thead className="bg-white/[0.03] text-xs text-slate-400">
                <tr>
                  <th className="px-5 py-3">Name</th>
                  <th className="px-5 py-3">Email</th>
                  <th className="px-5 py-3">Course</th>
                  <th className="px-5 py-3">Created</th>
                </tr>
              </thead>
              <tbody>
                {students.map((student) => (
                  <tr key={student.id} className="border-t border-line">
                    <td className="px-5 py-3 font-bold">{student.name}</td>
                    <td className="px-5 py-3 text-slate-400">{student.email}</td>
                    <td className="px-5 py-3 text-slate-400">{student.course}</td>
                    <td className="px-5 py-3 text-slate-400">{new Date(student.created_at).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="mt-6 grid gap-5 xl:grid-cols-2">
        <form className="panel p-5" onSubmit={submitExam}>
          <h2 className="font-black">Create exam</h2>
          <p className="mt-1 text-sm text-slate-400">New exams remain drafts until you publish them.</p>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <div>
              <label className="label" htmlFor="exam-title">Title</label>
              <input id="exam-title" className="field" required value={examForm.title} onChange={(event) => setExamForm({ ...examForm, title: event.target.value })} />
            </div>
            <div>
              <label className="label" htmlFor="exam-subject">Subject</label>
              <input id="exam-subject" className="field" required value={examForm.subject} onChange={(event) => setExamForm({ ...examForm, subject: event.target.value })} />
            </div>
            <div>
              <label className="label" htmlFor="exam-duration">Duration (minutes)</label>
              <input id="exam-duration" className="field" type="number" min="1" required value={examForm.durationMinutes} onChange={(event) => setExamForm({ ...examForm, durationMinutes: Number(event.target.value) })} />
            </div>
            <div>
              <label className="label" htmlFor="exam-marks">Total marks</label>
              <input id="exam-marks" className="field" type="number" min="1" required value={examForm.totalMarks} onChange={(event) => setExamForm({ ...examForm, totalMarks: Number(event.target.value) })} />
            </div>
          </div>
          <div className="mt-3">
            <label className="label" htmlFor="exam-description">Description</label>
            <textarea id="exam-description" className="field min-h-24 resize-y" value={examForm.description} onChange={(event) => setExamForm({ ...examForm, description: event.target.value })} />
          </div>
          <button className="button-primary mt-5"><Plus size={17} />Create exam</button>
        </form>

        <form className="panel p-5" onSubmit={submitQuestion}>
          <h2 className="font-black">Add MCQ question</h2>
          <p className="mt-1 text-sm text-slate-400">Attach four options and select the correct answer.</p>
          <div className="mt-5">
            <label className="label" htmlFor="question-exam">Exam</label>
            <select id="question-exam" className="field" required value={questionForm.examId} onChange={(event) => setQuestionForm({ ...questionForm, examId: event.target.value })}>
              <option value="">Select an exam</option>
              {exams.map((exam) => <option key={exam.id} value={exam.id}>{exam.title}</option>)}
            </select>
          </div>
          <div className="mt-3">
            <label className="label" htmlFor="question-text">Question</label>
            <textarea id="question-text" className="field min-h-20 resize-y" required value={questionForm.questionText} onChange={(event) => setQuestionForm({ ...questionForm, questionText: event.target.value })} />
          </div>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {["A", "B", "C", "D"].map((option) => (
              <div key={option}>
                <label className="label" htmlFor={`option-${option}`}>Option {option}</label>
                <input id={`option-${option}`} className="field" required value={questionForm[`option${option}`]} onChange={(event) => setQuestionForm({ ...questionForm, [`option${option}`]: event.target.value })} />
              </div>
            ))}
          </div>
          <div className="mt-3">
            <label className="label" htmlFor="correct-option">Correct option</label>
            <select id="correct-option" className="field" value={questionForm.correctOption} onChange={(event) => setQuestionForm({ ...questionForm, correctOption: event.target.value })}>
              {["A", "B", "C", "D"].map((option) => <option key={option}>{option}</option>)}
            </select>
          </div>
          <button className="button-primary mt-5"><Plus size={17} />Add question</button>
        </form>
      </section>

      <section className="panel mt-6 overflow-hidden">
        <div className="border-b border-line p-5">
          <h2 className="font-black">Exam publishing</h2>
          <p className="mt-1 text-sm text-slate-400">Publish exams only after their questions are ready.</p>
        </div>
        <div className="grid gap-3 p-4 lg:grid-cols-2">
          {exams.map((exam) => (
            <article key={exam.id} className="rounded-md border border-line bg-white/[0.03] p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-black uppercase text-amber">{exam.subject}</p>
                  <h3 className="mt-1 font-black">{exam.title}</h3>
                </div>
                <span className={`rounded-full border px-2.5 py-1 text-xs font-bold ${
                  exam.status === "published"
                    ? "border-mint/30 bg-mint/10 text-mint"
                    : "border-amber/30 bg-amber/10 text-amber"
                }`}>
                  {exam.status}
                </span>
              </div>
              <p className="mt-3 text-sm text-slate-400">{exam.question_count} questions | {exam.duration_minutes} minutes</p>
              <button className="button-secondary mt-4" onClick={() => updateStatus(exam)}>
                <Upload size={16} />
                Mark as {exam.status === "published" ? "draft" : "published"}
              </button>
            </article>
          ))}
        </div>
      </section>

      <section className="panel mt-6 min-w-0 overflow-hidden">
        <div className="border-b border-line p-5">
          <h2 className="font-black">Student results</h2>
          <p className="mt-1 text-sm text-slate-400">All submitted exam attempts, newest first.</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="bg-white/[0.03] text-xs text-slate-400">
              <tr>
                <th className="px-5 py-3">Student</th>
                <th className="px-5 py-3">Exam</th>
                <th className="px-5 py-3">Score</th>
                <th className="px-5 py-3">Percentage</th>
                <th className="px-5 py-3">Submitted</th>
              </tr>
            </thead>
            <tbody>
              {results.map((result) => (
                <tr key={result.id} className="border-t border-line">
                  <td className="px-5 py-3">
                    <p className="font-bold">{result.student_name}</p>
                    <p className="text-xs text-slate-400">{result.student_email}</p>
                  </td>
                  <td className="px-5 py-3 text-slate-300">{result.exam_title}</td>
                  <td className="px-5 py-3">{result.score}/{result.total_questions}</td>
                  <td className="px-5 py-3 font-bold text-mint">{Number(result.percentage).toFixed(1)}%</td>
                  <td className="px-5 py-3 text-slate-400">{new Date(result.submitted_at).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
