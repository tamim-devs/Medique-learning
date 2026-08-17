import Link from "next/link";
import {
  ArrowLeft,
  BadgeCheck,
  Clock,
  GraduationCap,
  Languages,
  MapPin,
} from "lucide-react";

import { getTutorById } from "@/lib/tutor/api";
import BookingCard from "@/components/BookingCard";

const TutorDetailsPage = async ({ params }) => {
  const { id } = await params;

  const tutor = await getTutorById(id);

  if (!tutor) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4 dark:bg-slate-950">
        <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800">
            <GraduationCap
              size={28}
              className="text-slate-400"
            />
          </div>

          <h1 className="mt-5 text-xl font-bold text-slate-900 dark:text-white">
            Tutor Not Found
          </h1>

          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            The tutor you are looking for does not exist or has been removed.
          </p>

          <Link
            href="/tutors"
            className="mt-6 inline-flex h-11 items-center justify-center rounded-xl bg-blue-600 px-6 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            Browse Tutors
          </Link>
        </div>
      </main>
    );
  }

const {
  name,
  image,
  subject,
  experience,
  hourlyRate,
  location,
  bio,
  qualification = "Not specified",
  languages = [],
  verified = false,
} = tutor;

  return (
    <main className="min-h-screen bg-slate-50 dark:bg-slate-950">
      
      {/* ================= HEADER ================= */}
      <section className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="mx-auto max-w-6xl px-4 py-5 sm:px-6 lg:px-8">
          <Link
            href="/tutors"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400"
          >
            <ArrowLeft size={17} />
            Back to Tutors
          </Link>
        </div>
      </section>

      {/* ================= PROFILE ================= */}
      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        <div className="grid gap-6 lg:grid-cols-[1fr_360px]">

          {/* ================= LEFT ================= */}
          <div className="space-y-6">

            {/* Profile Card */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">

              {/* Cover */}
              <div className="h-32 bg-linear-to-r from-blue-600 via-blue-500 to-indigo-600 sm:h-40" />

              {/* Profile */}
              <div className="px-5 pb-6 sm:px-8">
                <div className="-mt-16 flex flex-col gap-5 sm:-mt-20 sm:flex-row sm:items-end sm:justify-between">

                  <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-end">

                    {/* Image */}
                    <div className="h-28 w-28 overflow-hidden rounded-2xl border-4 border-white bg-slate-100 shadow-lg sm:h-36 sm:w-36 dark:border-slate-900 dark:bg-slate-800">
                      <img
                        src={
                          image ||
                          "https://i.pravatar.cc/500"
                        }
                        alt={`${name} profile`}
                        className="h-full w-full object-cover"
                      />
                    </div>

                    {/* Name */}
                    <div className="pb-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
                          {name}
                        </h1>

                        {verified && (
                          <BadgeCheck
                            size={22}
                            className="fill-blue-500 text-white"
                          />
                        )}
                      </div>

                      <p className="mt-1 text-sm font-medium text-blue-600 dark:text-blue-400">
                        {subject}
                      </p>

                      <div className="mt-2 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                        <MapPin size={15} />
                        {location || "Location not specified"}
                      </div>
                    </div>

                  </div>
                </div>

                {/* Stats */}
                <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3">

                  {/* Experience */}
                  <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60">
                    <div className="flex items-center gap-2">
                      <Clock
                        size={17}
                        className="text-violet-500"
                      />

                      <span className="text-sm font-bold text-slate-900 dark:text-white">
                        {experience || "N/A"}
                      </span>
                    </div>

                    <p className="mt-1 text-xs text-slate-400">
                      Experience
                    </p>
                  </div>

                  {/* Qualification */}
                  <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60">
                    <div className="flex items-center gap-2">
                      <GraduationCap
                        size={17}
                        className="text-blue-500"
                      />

                      <span className="truncate text-sm font-bold text-slate-900 dark:text-white">
                        {qualification}
                      </span>
                    </div>

                    <p className="mt-1 text-xs text-slate-400">
                      Qualification
                    </p>
                  </div>

                  {/* Hourly Rate */}
                  <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60">
                    <div className="flex items-center gap-2">
                      <span className="text-lg font-bold text-blue-600 dark:text-blue-400">
                        ${hourlyRate || 0}
                      </span>

                      <span className="text-xs text-slate-400">
                        /hr
                      </span>
                    </div>

                    <p className="mt-1 text-xs text-slate-400">
                      Hourly Rate
                    </p>
                  </div>

                </div>
              </div>
            </div>

            {/* About */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7 dark:border-slate-800 dark:bg-slate-900">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                About {name}
              </h2>

              <p className="mt-4 text-sm leading-7 text-slate-500 dark:text-slate-400">
                {bio ||
                  "No biography has been provided by this tutor yet."}
              </p>
            </div>

            {/* Teaching Information */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7 dark:border-slate-800 dark:bg-slate-900">

              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Teaching Information
              </h2>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">

                {/* Subject */}
                <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                    <GraduationCap size={19} />
                  </div>

                  <div>
                    <p className="text-xs text-slate-400">
                      Subject
                    </p>

                    <p className="mt-1 text-sm font-semibold text-slate-700 dark:text-slate-200">
                      {subject}
                    </p>
                  </div>
                </div>

                {/* Experience */}
                <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-violet-50 text-violet-600 dark:bg-violet-500/10 dark:text-violet-400">
                    <Clock size={19} />
                  </div>

                  <div>
                    <p className="text-xs text-slate-400">
                      Experience
                    </p>

                    <p className="mt-1 text-sm font-semibold text-slate-700 dark:text-slate-200">
                      {experience || "Not specified"}
                    </p>
                  </div>
                </div>

              </div>

              {/* Languages */}
              {languages.length > 0 && (
                <div className="mt-5">

                  <div className="mb-3 flex items-center gap-2">
                    <Languages
                      size={17}
                      className="text-slate-400"
                    />

                    <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                      Languages
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {languages.map((language) => (
                      <span
                        key={language}
                        className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                      >
                        {language}
                      </span>
                    ))}
                  </div>

                </div>
              )}

            </div>
          </div>

          {/* ================= RIGHT SIDEBAR ================= */}
          <BookingCard
            id={tutor._id}
  name={tutor.name}
  hourlyRate={tutor.hourlyRate}
  totalSlot={tutor.totalSlot}
  available={tutor.available}
  nextAvailable={tutor.nextAvailable}
  email={tutor.email}
  phone={tutor.phone}
  location={tutor.location}
  image={tutor.image}
          />

        </div>
      </section>
    </main>
  );
};

export default TutorDetailsPage;