import { Award, CalendarDays, Trophy } from "lucide-react";
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { apiRequest } from "../api/client";

export default function ResultsPage() {
  const location = useLocation();
  const [results, setResults] = useState([]);
  const [error, setError] = useState("");
  const latestResult = location.state?.latestResult;

  useEffect(() => {
    apiRequest("/student/results")
      .then((data) => setResults(data.results))
      .catch((requestError) => setError(requestError.message));
  }, []);

  return (
    <div>
      <div className="mb-7">
        <p className="text-xs font-black uppercase text-mint">Performance</p>
        <h1 className="mt-2 text-3xl font-black">My results</h1>
        <p className="mt-2 text-sm text-slate-400">Review every submitted exam and your recorded score.</p>
      </div>

      {latestResult && (
        <div className="mb-5 rounded-lg border border-mint/40 bg-mint/10 p-5">
          <div className="flex items-start gap-3">
            <Trophy className="text-mint" size={24} />
            <div>
              <p className="text-xs font-black uppercase text-mint">Just submitted</p>
              <h2 className="mt-1 text-lg font-black">{latestResult.examTitle}</h2>
              <p className="mt-1 text-sm text-slate-300">
                Score: {latestResult.score}/{latestResult.totalQuestions} ({latestResult.percentage}%)
              </p>
            </div>
          </div>
        </div>
      )}

      {error && <div className="mb-5 rounded-md border border-coral/40 bg-coral/10 p-3 text-coral">{error}</div>}

      <div className="grid gap-4 xl:grid-cols-2">
        {results.map((result) => (
          <article key={result.id} className="panel p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-black uppercase text-amber">{result.subject}</p>
                <h2 className="mt-2 font-black">{result.exam_title}</h2>
              </div>
              <div className="flex h-14 w-14 items-center justify-center rounded-md bg-mint/10 text-lg font-black text-mint">
                {Number(result.percentage).toFixed(0)}%
              </div>
            </div>
            <div className="mt-5 grid grid-cols-2 gap-3 border-t border-line pt-4 text-sm text-slate-400">
              <span className="flex items-center gap-2"><Award size={16} />{result.score}/{result.total_questions}</span>
              <span className="flex items-center gap-2"><CalendarDays size={16} />{new Date(result.submitted_at).toLocaleDateString()}</span>
            </div>
          </article>
        ))}
      </div>

      {!error && results.length === 0 && (
        <div className="panel p-8 text-center text-sm text-slate-400">No exam results have been recorded yet.</div>
      )}
    </div>
  );
}
