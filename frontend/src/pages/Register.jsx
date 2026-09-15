import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Briefcase, Sparkles, CheckCircle2 } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import Button from "../components/Button";
import Input from "../components/Input";
import Select from "../components/Select";
import ErrorMessage from "../components/ErrorMessage";
import { getErrorMessage, ROLES } from "../utils/constants";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: ROLES.JOB_SEEKER,
  });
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
      const user = await register(form);
      if (user.role === "RECRUITER") {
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
      <div className="glow-orb -left-20 bottom-0 h-72 w-72 bg-fuchsia-300/25" /><div className="glow-orb -right-20 top-10 h-80 w-80 bg-primary-300/30" />
      <div className="relative grid w-full max-w-5xl overflow-hidden rounded-[2rem] border border-white bg-white/70 shadow-[0_30px_80px_rgba(42,34,101,.16)] backdrop-blur-xl lg:grid-cols-[.95fr_1.05fr]">
        <aside className="relative hidden overflow-hidden bg-gradient-to-br from-indigo-950 via-primary-800 to-primary-600 p-10 text-white lg:flex lg:flex-col lg:justify-between"><div><div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15"><Sparkles className="h-6 w-6" /></div><p className="mt-8 text-sm font-bold uppercase tracking-[.2em] text-primary-200">A new beginning</p><h2 className="mt-3 text-4xl font-extrabold leading-tight">Make your work matter.</h2><p className="mt-5 text-sm leading-7 text-primary-100">Whether you are hiring or pursuing a role, RecruitX puts the right next step in reach.</p></div><div className="space-y-3 text-sm text-primary-50"><p className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-primary-200"/> Build your profile</p><p className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-primary-200"/> Discover the right fit</p><p className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-primary-200"/> Keep momentum visible</p></div></aside>
        <div className="w-full p-7 sm:p-10"><div><div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary-600 text-white shadow-lg shadow-primary-500/25 lg:hidden"><Briefcase className="h-6 w-6" /></div><p className="mt-5 text-xs font-extrabold uppercase tracking-[.18em] text-primary-600">Join RecruitX</p><h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-950">Create your account</h1><p className="mt-2 text-sm text-slate-500">Set up your space in a few moments.</p></div>
        <div className="mt-8">
          {error && <ErrorMessage message={error} onClose={() => setError("")} className="mb-4" />}
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Full Name"
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="John Doe"
              required
              autoComplete="name"
            />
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
              minLength={6}
              autoComplete="new-password"
            />
            <Select
              label="I am a..."
              name="role"
              value={form.role}
              onChange={handleChange}
              required
            >
              <option value={ROLES.JOB_SEEKER}>Job Seeker - looking for opportunities</option>
              <option value={ROLES.RECRUITER}>Recruiter - hiring for my company</option>
            </Select>
            <Button type="submit" loading={loading} className="w-full">
              Create Account
            </Button>
          </form>
          <p className="mt-7 text-center text-sm text-slate-500">
            Already have an account?{" "}
            <Link to="/login" className="font-semibold text-primary-600 hover:text-primary-700">
              Sign in
            </Link>
          </p>
        </div>
        </div>
      </div>
    </div>
  );
}
