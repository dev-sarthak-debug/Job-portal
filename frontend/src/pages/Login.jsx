import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Briefcase, Sparkles } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import Button from "../components/Button";
import Input from "../components/Input";
import ErrorMessage from "../components/ErrorMessage";
import { getErrorMessage } from "../utils/constants";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from || null;

  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const user = await login(form);
      if (from) {
        navigate(from, { replace: true });
      } else if (user.role === "RECRUITER") {
        navigate("/recruiter/dashboard", { replace: true });
      } else {
        navigate("/jobs", { replace: true });
      }
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-[calc(100vh-76px)] items-center justify-center overflow-hidden px-4 py-10 sm:px-6">
      <div className="glow-orb -left-20 top-20 h-72 w-72 bg-primary-300/30" />
      <div className="glow-orb -right-20 bottom-0 h-80 w-80 bg-indigo-300/25" />
      <div className="relative grid w-full max-w-5xl overflow-hidden rounded-[2rem] border border-white bg-white/70 shadow-[0_30px_80px_rgba(42,34,101,.16)] backdrop-blur-xl lg:grid-cols-[.95fr_1.05fr]">
        <aside className="relative hidden overflow-hidden bg-gradient-to-br from-primary-800 via-primary-700 to-indigo-900 p-10 text-white lg:flex lg:flex-col lg:justify-between">
          <div><div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15"><Briefcase className="h-6 w-6" /></div><p className="mt-8 text-sm font-bold uppercase tracking-[.2em] text-primary-200">RecruitX Careers</p><h2 className="mt-3 text-4xl font-extrabold leading-tight">Your next chapter starts here.</h2><p className="mt-5 max-w-sm text-sm leading-7 text-primary-100">Step into a focused space for finding opportunities and moving your career forward.</p></div>
          <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur"><Sparkles className="h-5 w-5 text-yellow-200" /><p className="mt-3 text-sm font-bold">A better way to build a career.</p><p className="mt-1 text-xs leading-5 text-primary-100">Search, apply, and track every meaningful move in one place.</p></div>
          <div className="absolute -right-12 top-20 h-48 w-48 rounded-full border-[28px] border-primary-400/20" />
        </aside>
        <div className="w-full p-7 sm:p-10">
        <div>
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary-600 text-white shadow-lg shadow-primary-500/25 lg:hidden"><Briefcase className="h-6 w-6" /></div>
          <p className="mt-5 text-xs font-extrabold uppercase tracking-[.18em] text-primary-600">Welcome back</p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-950">Sign in to RecruitX</h1>
          <p className="mt-2 text-sm text-slate-500">Continue toward your next opportunity.</p>
        </div>

        <div className="mt-8">
          {error && <ErrorMessage message={error} onClose={() => setError("")} className="mb-4" />}
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Email"
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="john@example.com"
              required
              autoComplete="email"
            />
            <Input
              label="Password"
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="••••••••"
              required
              autoComplete="current-password"
            />
            <Button type="submit" loading={loading} className="w-full">
              Sign In
            </Button>
          </form>
          <p className="mt-7 text-center text-sm text-slate-500">
            Don't have an account?{" "}
            <Link to="/register" className="font-semibold text-primary-600 hover:text-primary-700">
              Sign up
            </Link>
          </p>
        </div>
        </div>
      </div>
    </div>
  );
}
