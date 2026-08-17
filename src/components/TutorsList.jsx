"use client";

import { useEffect, useState } from "react";
import { Search, SlidersHorizontal, Users } from "lucide-react";
import TutorCard from "@/components/TutorCard";
import { getTutor } from "@/lib/tutor/api";

const TutorsList = () => {
  const [search, setSearch] = useState("");
  const [tutors, setTutors] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchTutors = async (value = "") => {
    try {
      setLoading(true);

      const result = await getTutor(value);

      setTutors(result || []);
    } catch (error) {
      console.error("Search error:", error);
      setTutors([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchTutors(search);
    }, 300);

    return () => clearTimeout(timer);
  }, [search]);

  return (
    <>
      <div className="mx-auto mt-8 flex max-w-4xl flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search
            size={19}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by tutor name or subject..."
            className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 pl-11 pr-4 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
          />
        </div>

        <button
          type="button"
          className="flex h-12 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 text-sm font-semibold text-slate-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
        >
          <SlidersHorizontal size={17} />
          Filters
        </button>
      </div>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <Users
                size={20}
                className="text-blue-600 dark:text-blue-400"
              />

              <h2 className="text-xl font-bold text-slate-900 sm:text-2xl dark:text-white">
                Available Tutors
              </h2>
            </div>

            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Choose a tutor that matches your learning needs.
            </p>
          </div>

          <div className="w-fit rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
            {tutors.length}{" "}
            {tutors.length === 1 ? "Tutor" : "Tutors"} Found
          </div>
        </div>

        {loading ? (
          <div className="py-20 text-center text-slate-500">
            Searching tutors...
          </div>
        ) : tutors.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {tutors.map((tutor) => (
              <TutorCard
                key={tutor._id}
                tutor={tutor}
              />
            ))}
          </div>
        ) : (
          <div className="flex min-h-80 flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white px-6 text-center dark:border-slate-700 dark:bg-slate-900">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
              <Users size={28} />
            </div>

            <h3 className="mt-5 text-lg font-bold text-slate-900 dark:text-white">
              No tutors found
            </h3>

            <p className="mt-2 max-w-md text-sm text-slate-500 dark:text-slate-400">
              Try searching with another tutor name or subject.
            </p>
          </div>
        )}
      </section>
    </>
  );
};

export default TutorsList;