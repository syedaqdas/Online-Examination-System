import { ArrowRight, LockKeyhole, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function LoginPage() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  if (user) {
    return <Navigate to={user.role === "admin" ? "/admin" : "/student"} replace />;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      const authenticatedUser = await login(form.email, form.password);
      navigate(authenticatedUser.role === "admin" ? "/admin" : "/student");
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="grid min-h-screen bg-ink text-white lg:grid-cols-[1.05fr_0.95fr]">
      <section className="flex items-center border-b border-line p-6 sm:p-10 lg:border-b-0 lg:border-r lg:p-16">
        <div className="max-w-2xl">
          <div className="mb-10 flex h-12 w-12 items-center justify-center rounded-md bg-mint font-black text-ink">
            EF
          </div>
          <p className="mb-4 text-xs font-black uppercase text-mint">Secure examination workspace</p>
          <h1 className="max-w-xl text-4xl font-black leading-tight sm:text-6xl">
            Exams, administration, and results in one focused system.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-slate-400">
            Students can take published MCQ exams and review results. Administrators can manage
            students, exams, questions, publishing, and performance records.
          </p>
          <div className="mt-10 grid gap-3 sm:grid-cols-2">
            <div className="panel flex items-start gap-3 p-4">
              <ShieldCheck className="mt-0.5 text-mint" size={20} />
              <div>
                <p className="font-bold">JWT authentication</p>
                <p className="mt-1 text-sm text-slate-400">Role-aware access for students and admins.</p>
              </div>
            </div>
            <div className="panel flex items-start gap-3 p-4">
              <LockKeyhole className="mt-0.5 text-amber" size={20} />
              <div>
                <p className="font-bold">Protected credentials</p>
                <p className="mt-1 text-sm text-slate-400">Passwords are stored with bcrypt hashing.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="flex items-center justify-center p-6 sm:p-10">
        <form className="panel w-full max-w-md p-6 sm:p-8" onSubmit={handleSubmit}>
          <p className="text-xs font-black uppercase text-mint">Welcome back</p>
          <h2 className="mt-2 text-2xl font-black">Sign in to ExamFlow</h2>
          <p className="mt-2 text-sm text-slate-400">Use your student or administrator account.</p>

          {error && (
            <div className="mt-5 rounded-md border border-coral/40 bg-coral/10 px-3 py-2 text-sm text-coral">
              {error}
            </div>
          )}

          <div className="mt-6">
            <label className="label" htmlFor="email">
              Email
            </label>
            <input
              id="email"
              className="field"
              type="email"
              autoComplete="email"
              required
              value={form.email}
              onChange={(event) => setForm({ ...form, email: event.target.value })}
              placeholder="you@example.com"
            />
          </div>

          <div className="mt-4">
            <label className="label" htmlFor="password">
              Password
            </label>
            <input
              id="password"
              className="field"
              type="password"
              autoComplete="current-password"
              required
              value={form.password}
              onChange={(event) => setForm({ ...form, password: event.target.value })}
              placeholder="Enter your password"
            />
          </div>

          <button className="button-primary mt-6 w-full" disabled={loading}>
            {loading ? "Signing in..." : "Sign in"}
            {!loading && <ArrowRight size={18} />}
          </button>

          <div className="mt-6 border-t border-line pt-5 text-xs leading-6 text-slate-400">
            <p>Demo admin: admin@example.com / Admin@123</p>
            <p>Demo student: student@example.com / Student@123</p>
          </div>
        </form>
      </section>
    </main>
  );
}
