"use client";

import Link from "next/link";
import {
  MapPin,
  Clock,
  GraduationCap,
  Languages,
  BadgeCheck,
  CalendarDays,
  Heart,
  CalendarCheck,
} from "lucide-react";
import { useState } from "react";

const TutorCard = ({ tutor }) => {
  const [isFavorite, setIsFavorite] = useState(false);

  const {
    _id,
    name,
    image,
    subject,
    experience,
    hourlyRate,
    location,
    bio,
    qualification = "Not specified",
    languages = [],
    available = true,
    verified = false,
    nextAvailable = "Available now",
    totalSlot = 0,
  } = tutor;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900">

      {/* ================= IMAGE ================= */}
      <div className="relative h-64 overflow-hidden bg-slate-100 sm:h-60 dark:bg-slate-800">

        <img
          src={image || "https://i.pravatar.cc/500"}
          alt={`${name} - ${subject} tutor`}
          className="h-full w-full object-cover object-center transition duration-500 group-hover:scale-105"
        />

        {/* Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

        {/* Top Actions */}
        <div className="absolute left-4 right-4 top-4 flex items-center justify-between">

          {/* Availability */}
          <span
            className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold shadow-sm backdrop-blur-md ${
              available
                ? "bg-emerald-500/90 text-white"
                : "bg-slate-900/75 text-white"
            }`}
          >
            <span
              className={`h-2 w-2 rounded-full ${
                available ? "bg-white" : "bg-slate-400"
              }`}
            />

            {available ? "Available" : "Unavailable"}
          </span>

          {/* Favorite */}
          <button
            type="button"
            onClick={() => setIsFavorite((prev) => !prev)}
            aria-label={
              isFavorite
                ? "Remove tutor from favorites"
                : "Add tutor to favorites"
            }
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-slate-600 shadow-md backdrop-blur-md transition hover:scale-105 hover:bg-white dark:bg-slate-900/90 dark:text-slate-300 dark:hover:bg-slate-900"
          >
            <Heart
              size={18}
              className={
                isFavorite
                  ? "fill-red-500 text-red-500"
                  : ""
              }
            />
          </button>
        </div>

        {/* Tutor Info */}
        <div className="absolute bottom-4 left-4 right-4">

          <div className="flex items-center gap-2">
            <h2 className="truncate text-xl font-bold text-white">
              {name}
            </h2>

            {verified && (
              <BadgeCheck
                size={19}
                className="shrink-0 fill-blue-500 text-white"
              />
            )}
          </div>

          <p className="mt-1 truncate text-sm font-medium text-white/80">
            {subject}
          </p>
        </div>
      </div>

      {/* ================= CONTENT ================= */}
      <div className="flex flex-1 flex-col p-5">

        {/* Price + Slots */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-4 dark:border-slate-800">

          {/* Slots */}
          <div>
            <p className="text-xs text-slate-400">
              Available Slots
            </p>

            <div className="mt-1 flex items-center gap-1.5">
              <CalendarCheck
                size={16}
                className={
                  available && totalSlot > 0
                    ? "text-emerald-500"
                    : "text-slate-400"
                }
              />

              <p className="text-sm font-bold text-slate-700 dark:text-slate-200">
                {available ? totalSlot : 0}
                <span className="ml-1 text-xs font-medium text-slate-400">
                  slots
                </span>
              </p>
            </div>
          </div>

          {/* Hourly Rate */}
          <div className="text-right">
            <p className="text-xs text-slate-400">
              Hourly rate
            </p>

            <p className="text-lg font-bold text-blue-600 dark:text-blue-400">
              ${hourlyRate || 0}
              <span className="text-xs font-medium text-slate-400">
                /hr
              </span>
            </p>
          </div>
        </div>

        {/* ================= DETAILS ================= */}

        {/* Qualification */}
        <div className="mt-4 flex items-start gap-3">

          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
            <GraduationCap size={19} />
          </div>

          <div className="min-w-0">
            <p className="text-xs font-medium text-slate-400">
              Qualification
            </p>

            <p className="mt-0.5 truncate text-sm font-semibold text-slate-700 dark:text-slate-200">
              {qualification}
            </p>
          </div>
        </div>

        {/* Experience */}
        <div className="mt-3 flex items-start gap-3">

          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-600 dark:bg-violet-500/10 dark:text-violet-400">
            <Clock size={18} />
          </div>

          <div className="min-w-0">
            <p className="text-xs font-medium text-slate-400">
              Experience
            </p>

            <p className="mt-0.5 truncate text-sm font-semibold text-slate-700 dark:text-slate-200">
              {experience || "Not specified"}
            </p>
          </div>
        </div>

        {/* Location */}
        <div className="mt-3 flex items-start gap-3">

          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-50 text-rose-600 dark:bg-rose-500/10 dark:text-rose-400">
            <MapPin size={18} />
          </div>

          <div className="min-w-0">
            <p className="text-xs font-medium text-slate-400">
              Location
            </p>

            <p className="mt-0.5 truncate text-sm font-semibold text-slate-700 dark:text-slate-200">
              {location || "Not specified"}
            </p>
          </div>
        </div>

        {/* Languages */}
        {languages.length > 0 && (
          <div className="mt-4 flex items-start gap-3">

            <Languages
              size={17}
              className="mt-1 shrink-0 text-slate-400"
            />

            <div className="flex flex-wrap gap-1.5">
              {languages.slice(0, 3).map((language) => (
                <span
                  key={language}
                  className="rounded-md bg-slate-100 px-2 py-1 text-[11px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                >
                  {language}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Bio */}
        <p className="mt-4 line-clamp-2 min-h-12 text-sm leading-6 text-slate-500 dark:text-slate-400">
          {bio || "No description available for this tutor."}
        </p>

        {/* Next Available */}
        {available && (
          <div className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-100 bg-emerald-50 px-3 py-2.5 text-xs font-medium text-emerald-700 dark:border-emerald-500/10 dark:bg-emerald-500/10 dark:text-emerald-400">

            <CalendarDays
              size={15}
              className="shrink-0"
            />

            <span className="truncate">
              Next available:{" "}
              <strong>{nextAvailable}</strong>
            </span>
          </div>
        )}

        {/* No slots */}
        {available && totalSlot <= 0 && (
          <div className="mt-3 rounded-xl bg-amber-50 px-3 py-2 text-xs font-medium text-amber-700 dark:bg-amber-500/10 dark:text-amber-400">
            No booking slots available
          </div>
        )}

        {/* ================= ACTION ================= */}
        <div className="mt-auto pt-5">

          <Link
            href={`/tutors/${_id}`}
            className="flex h-11 w-full items-center justify-center rounded-xl border border-slate-200 bg-white px-3 text-center text-sm font-semibold text-slate-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200 dark:hover:border-blue-500/30 dark:hover:bg-blue-500/10 dark:hover:text-blue-400"
          >
            View Profile
          </Link>

        </div>
      </div>
    </article>
  );
};

export default TutorCard;