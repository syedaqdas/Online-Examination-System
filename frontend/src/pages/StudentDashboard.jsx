import { BookOpenCheck, Clock3, FileQuestion, Play } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { apiRequest } from "../api/client";
import { useAuth } from "../context/AuthContext";

export default function StudentDashboard() {
  const { user } = useAuth();
  const [exams, setExams] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiRequest("/student/exams")
      .then((data) => setExams(data.exams))
      .catch((requestError) => setError(requestError.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <div className="mb-7">
        <p className="text-xs font-black uppercase text-mint">Student workspace</p>
        <h1 className="mt-2 text-3xl font-black">Welcome, {user.name}</h1>
        <p className="mt-2 text-sm text-slate-400">
          Choose a published exam when you are ready. Your score is saved automatically after submission.
        </p>
      </div>

      {error && <div className="mb-5 rounded-md border border-coral/40 bg-coral/10 p-3 text-coral">{error}</div>}

      {loading ? (
        <div className="panel p-6 text-sm text-slate-400">Loading available exams...</div>
      ) : exams.length === 0 ? (
        <div className="panel p-8 text-center">
          <BookOpenCheck className="mx-auto text-mint" size={30} />
          <h2 className="mt-3 font-black">No published exams yet</h2>
          <p className="mt-2 text-sm text-slate-400">Check again after your administrator publishes an exam.</p>
        </div>
      ) : (
        <div className="grid gap-4 xl:grid-cols-2">
          {exams.map((exam) => (
            <article key={exam.id} className="panel flex min-h-64 flex-col p-5 transition hover:border-mint/50">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-black uppercase text-amber">{exam.subject}</p>
                  <h2 className="mt-2 text-xl font-black">{exam.title}</h2>
                </div>
                <span className="rounded-full border border-mint/30 bg-mint/10 px-2.5 py-1 text-xs font-bold text-mint">
                  Published
                </span>
              </div>
              <p className="mt-4 flex-1 text-sm leading-6 text-slate-400">
                {exam.description || "Complete the questions and submit your answers for instant scoring."}
              </p>
              <div className="mt-5 grid grid-cols-3 gap-2 border-t border-line pt-4 text-xs text-slate-400">
                <span className="flex items-center gap-1.5"><Clock3 size={15} />{exam.duration_minutes} min</span>
                <span className="flex items-center gap-1.5"><FileQuestion size={15} />{exam.question_count} questions</span>
                <span>{exam.total_marks} marks</span>
              </div>
              <Link className="button-primary mt-5 w-full sm:w-fit" to={`/student/exams/${exam.id}`}>
                <Play size={17} />
                Start exam
              </Link>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
