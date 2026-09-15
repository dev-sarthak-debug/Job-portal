import { Link } from "react-router-dom";
import { ShieldX, Home } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function AccessDenied() {
  const { isRecruiter } = useAuth();
  const redirectLink = isRecruiter ? "/recruiter/dashboard" : "/jobs";

  return (
    <div className="relative flex min-h-[70vh] items-center justify-center overflow-hidden px-4 animate-fade-in">
      <div className="glow-orb -right-12 bottom-0 h-72 w-72 bg-primary-300/30" /><div className="soft-panel relative max-w-lg p-8 text-center sm:p-12">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-error-100">
          <ShieldX className="h-8 w-8 text-error-600" />
        </div>
        <h1 className="mt-4 text-2xl font-extrabold text-slate-900">Access denied</h1>
        <p className="mt-2 text-sm text-slate-500">
          You don't have permission to access this page.
        </p>
        <Link to={redirectLink} className="btn-primary mt-8">
          <Home className="h-4 w-4" />
          Go to Dashboard
        </Link>
      </div>
    </div>
  );
}
