import { Link } from "react-router-dom";
import { Home, Search } from "lucide-react";

export default function NotFound() {
  return (
    <div className="relative flex min-h-[70vh] items-center justify-center overflow-hidden px-4 animate-fade-in">
      <div className="glow-orb -left-12 top-10 h-72 w-72 bg-primary-300/30" /><div className="soft-panel relative max-w-lg p-8 text-center sm:p-12">
        <p className="text-8xl font-extrabold tracking-tighter text-primary-600">404</p>
        <h1 className="mt-4 text-2xl font-extrabold text-slate-900">This path is still being drawn.</h1>
        <p className="mt-2 text-sm text-slate-500">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
          <Link to="/" className="btn-primary">
            <Home className="h-4 w-4" />
            Go Home
          </Link>
          <Link to="/jobs" className="btn-secondary">
            <Search className="h-4 w-4" />
            Browse Jobs
          </Link>
        </div>
      </div>
    </div>
  );
}
