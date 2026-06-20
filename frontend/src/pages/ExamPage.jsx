import { ArrowLeft, CheckCircle2, Clock3, Send } from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { apiRequest } from "../api/client";

export default function ExamPage() {
  const { examId } = useParams();
  const navigate = useNavigate();
  const [exam, setExam] = useState(null);
  const [answers, setAnswers] = useState({});
  const [secondsLeft, setSecondsLeft] = useState(null);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    apiRequest(`/student/exams/${examId}`)
      .then((data) => {
        setExam(data.exam);
        setSecondsLeft(data.exam.duration_minutes * 60);
      })
      .catch((requestError) => setError(requestError.message));
  }, [examId]);

  const answeredCount = Object.keys(answers).length;
  const timeLabel = useMemo(() => {
    if (secondsLeft === null) return "--:--";
    const minutes = Math.floor(secondsLeft / 60);
    const seconds = secondsLeft % 60;
    return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  }, [secondsLeft]);

  useEffect(() => {
    if (secondsLeft === null || secondsLeft <= 0) return undefined;
    const timer = window.setInterval(() => setSecondsLeft((current) => current - 1), 1000);
    return () => window.clearInterval(timer);
  }, [secondsLeft]);

  const handleSubmit = useCallback(async () => {
    if (!exam || submitting) return;
    setSubmitting(true);
    setError("");

    try {
      const payload = Object.entries(answers).map(([questionId, option]) => ({
        questionId: Number(questionId),
        option
      }));
      const data = await apiRequest(`/student/exams/${examId}/submit`, {
        method: "POST",
        body: JSON.stringify({ answers: payload })
      });
      navigate("/student/results", { state: { latestResult: data.result } });
    } catch (requestError) {
      setError(requestError.message);
      setSubmitting(false);
    }
  }, [answers, exam, examId, navigate, submitting]);

  useEffect(() => {
    if (secondsLeft === 0 && exam) {
      handleSubmit();
    }
  }, [secondsLeft, exam, handleSubmit]);

  if (error && !exam) {
    return (
      <div className="panel p-6">
        <p className="text-coral">{error}</p>
        <Link className="button-secondary mt-4" to="/student"><ArrowLeft size={17} />Back to exams</Link>
      </div>
    );
  }

  if (!exam) {
    return <div className="panel p-6 text-sm text-slate-400">Loading exam...</div>;
  }

  return (
    <div className="mx-auto max-w-4xl">
      <div className="sticky top-20 z-20 panel mb-5 flex flex-wrap items-center justify-between gap-3 p-4">
        <div>
          <p className="text-xs font-black uppercase text-amber">{exam.subject}</p>
          <h1 className="mt-1 text-xl font-black">{exam.title}</h1>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm text-slate-400">{answeredCount}/{exam.questions.length} answered</span>
          <span className={`flex items-center gap-2 rounded-md border px-3 py-2 font-black ${
            secondsLeft < 120 ? "border-coral/50 bg-coral/10 text-coral" : "border-line bg-white/5 text-mint"
          }`}>
            <Clock3 size={17} />
            {timeLabel}
          </span>
        </div>
      </div>

      {error && <div className="mb-5 rounded-md border border-coral/40 bg-coral/10 p-3 text-coral">{error}</div>}

      <div className="space-y-4">
        {exam.questions.map((question, index) => (
          <article key={question.id} className="panel p-5 sm:p-6">
            <div className="flex gap-3">
              <span className="flex h-8 w-8 flex-none items-center justify-center rounded-md bg-mint/10 text-sm font-black text-mint">
                {index + 1}
              </span>
              <div className="min-w-0 flex-1">
                <h2 className="font-bold leading-6">{question.question_text}</h2>
                <div className="mt-4 grid gap-2 sm:grid-cols-2">
                  {["A", "B", "C", "D"].map((option) => {
                    const selected = answers[question.id] === option;
                    return (
                      <label
                        key={option}
                        className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-md border px-3 py-2 text-sm transition ${
                          selected
                            ? "border-mint bg-mint/10 text-white"
                            : "border-line bg-white/[0.03] text-slate-300 hover:border-slate-500"
                        }`}
                      >
                        <input
                          className="sr-only"
                          type="radio"
                          name={`question-${question.id}`}
                          value={option}
                          checked={selected}
                          onChange={() => setAnswers({ ...answers, [question.id]: option })}
                        />
                        <span className={`flex h-7 w-7 flex-none items-center justify-center rounded-md font-black ${
                          selected ? "bg-mint text-ink" : "bg-white/5 text-slate-400"
                        }`}>
                          {option}
                        </span>
                        {question[`option_${option.toLowerCase()}`]}
                        {selected && <CheckCircle2 className="ml-auto text-mint" size={18} />}
                      </label>
                    );
                  })}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-5 flex flex-col justify-between gap-3 border-t border-line pt-5 sm:flex-row">
        <Link className="button-secondary" to="/student"><ArrowLeft size={17} />Exit exam</Link>
        <button className="button-primary" onClick={handleSubmit} disabled={submitting}>
          <Send size={17} />
          {submitting ? "Submitting..." : "Submit answers"}
        </button>
      </div>
    </div>
  );
}
