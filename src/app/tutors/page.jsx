import TutorsList from "@/components/TutorsList";
import { Sparkles } from "lucide-react";

const TutorsPage = () => {
  return (
    <main className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <section className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-xs font-semibold text-blue-600 dark:border-blue-500/20 dark:bg-blue-500/10 dark:text-blue-400">
              <Sparkles size={14} />
              Find Your Perfect Tutor
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl dark:text-white">
              Learn from the{" "}
              <span className="text-blue-600 dark:text-blue-400">
                Best Tutors
              </span>
            </h1>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-slate-500 sm:text-base dark:text-slate-400">
              Connect with experienced tutors and find the right teacher
              for your learning goals.
            </p>
          </div>

          <TutorsList />
        </div>
      </section>
    </main>
  );
};

export default TutorsPage;