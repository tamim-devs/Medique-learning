import TutorCard from "@/components/TutorCard";
import { getFeaturedTutor } from "@/lib/tutor/api";
import { Sparkles, Users } from "lucide-react";

const Featured = async () => {
  const tutors = await getFeaturedTutor();

  const featuredTutors = tutors
    .filter((tutor) => tutor.available === true)
    .slice(0, 6);

  return (
    <section className="bg-slate-50 px-4 py-16 dark:bg-slate-950 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mb-2 flex items-center gap-2">
              <Sparkles
                size={20}
                className="text-blue-600 dark:text-blue-400"
              />

              <span className="text-sm font-semibold text-blue-600 dark:text-blue-400">
                Featured Tutors
              </span>
            </div>

            <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              Learn from our best tutors
            </h2>

            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500 dark:text-slate-400">
              Explore experienced tutors and find the perfect teacher
              for your learning journey.
            </p>
          </div>

          <div className="flex items-center gap-2 text-sm font-medium text-slate-500 dark:text-slate-400">
            <Users size={17} />
            {featuredTutors.length} tutors
          </div>
        </div>

        {/* Tutors */}
        {featuredTutors.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredTutors.map((tutor) => (
              <TutorCard
                key={tutor._id}
                tutor={tutor}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center dark:border-slate-700 dark:bg-slate-900">
            <p className="text-sm text-slate-500 dark:text-slate-400">
              No featured tutors available right now.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default Featured;