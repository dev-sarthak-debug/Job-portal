import { Briefcase } from "lucide-react";

export default function Footer() {
  return (
    <footer className="mt-12 border-t border-white/80 bg-white/70 backdrop-blur">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-indigo-700">
              <Briefcase className="h-4 w-4 text-white" />
            </div>
            <span className="text-sm font-extrabold text-slate-900">Recruit<span className="text-primary-600">X</span></span>
          </div>
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} RecruitX. All rights reserved.
          </p>
          <span className="text-sm font-semibold text-primary-600">Find your next opportunity</span>
        </div>
      </div>
    </footer>
  );
}
