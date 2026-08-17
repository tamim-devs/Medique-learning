"use client";

import CancelBookingButton from "@/components/DeleteBookingButton";
import { authClient } from "@/lib/auth-client";
import { getMyBookings } from "@/lib/tutor/api";
import {
  CalendarDays,
  Clock,
  Mail,
  MapPin,
  Phone,
  DollarSign,
  BookOpen,
} from "lucide-react";
import { useEffect, useState } from "react";

const Page = () => {
  const { data: session, isPending } = authClient.useSession();

  const user = session?.user;

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchBookings = async () => {
    if (!user?.id) return;

    try {
      setLoading(true);

      const result = await getMyBookings(user.id);

      setBookings(result || []);
    } catch (error) {
      console.error("Booking fetch error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user?.id) {
      fetchBookings();
    }
  }, [user?.id]);

  /* ================= LOADING ================= */

  if (isPending) {
    return (
      <main className="min-h-screen bg-slate-50 p-6 dark:bg-slate-950">
        <div className="mx-auto max-w-7xl">
          <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center dark:border-slate-800 dark:bg-slate-900">
            <p className="text-sm text-slate-500">
              Loading...
            </p>
          </div>
        </div>
      </main>
    );
  }

  /* ================= NOT LOGIN ================= */

  if (!user) {
    return (
      <main className="min-h-screen bg-slate-50 px-4 py-8 dark:bg-slate-950">
        <div className="mx-auto max-w-7xl">
          <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              Please login
            </h2>

            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              Login to see your booked sessions.
            </p>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-6 dark:bg-slate-950 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">

        {/* ================= HEADER ================= */}

        <div className="mb-8">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-600/20">
              <CalendarDays size={22} />
            </div>

            <div>
              <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                My Booked Sessions
              </h1>

              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                View and manage your booked tutor sessions.
              </p>
            </div>
          </div>
        </div>

        {/* ================= LOADING ================= */}

        {loading && (
          <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center dark:border-slate-800 dark:bg-slate-900">
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Loading your bookings...
            </p>
          </div>
        )}

        {/* ================= EMPTY ================= */}

        {!loading && bookings.length === 0 && (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center dark:border-slate-700 dark:bg-slate-900">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
              <CalendarDays size={28} />
            </div>

            <h2 className="mt-5 text-xl font-bold text-slate-900 dark:text-white">
              No booked sessions
            </h2>

            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              You haven't booked any tutor sessions yet.
            </p>
          </div>
        )}

        {/* ================= BOOKING CARDS ================= */}

        {!loading && bookings.length > 0 && (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {bookings.map((booking) => (
              <article
                key={booking._id}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900"
              >

                {/* Tutor Image */}

                <div className="relative h-56 overflow-hidden bg-slate-100 dark:bg-slate-800">
                  <img
                    src={
                      booking.tutorImage ||
                      "https://i.pravatar.cc/500"
                    }
                    alt={booking.tutorName || "Tutor"}
                    className="h-full w-full object-cover transition duration-500 hover:scale-105"
                  />

                  {/* Gradient */}

                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

                  {/* Status */}

                  <div className="absolute right-4 top-4">
                    <span className="rounded-full bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-white shadow">
                      {booking.status || "Booked"}
                    </span>
                  </div>

                  {/* Tutor name */}

                  <div className="absolute bottom-4 left-4 right-4">
                    <h2 className="truncate text-xl font-bold text-white">
                      {booking.tutorName}
                    </h2>

                    <p className="mt-1 text-sm text-white/80">
                      Tutor
                    </p>
                  </div>
                </div>

                {/* Content */}

                <div className="p-5">

                  {/* Price */}

                  <div className="flex items-center justify-between border-b border-slate-100 pb-4 dark:border-slate-800">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                        <DollarSign size={18} />
                      </div>

                      <div>
                        <p className="text-xs text-slate-400">
                          Session Price
                        </p>

                        <p className="text-lg font-bold text-slate-900 dark:text-white">
                          ${booking.hourlyRate || 0}
                          <span className="ml-1 text-xs font-medium text-slate-400">
                            / hour
                          </span>
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Subject */}

                  {booking.subject && (
                    <div className="mt-4 flex items-center gap-3">
                      <BookOpen
                        size={17}
                        className="shrink-0 text-slate-400"
                      />

                      <div>
                        <p className="text-xs text-slate-400">
                          Subject
                        </p>

                        <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                          {booking.subject}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Phone */}

                  {booking.tutorPhone && (
                    <div className="mt-4 flex items-center gap-3">
                      <Phone
                        size={17}
                        className="shrink-0 text-slate-400"
                      />

                      <div>
                        <p className="text-xs text-slate-400">
                          Phone
                        </p>

                        <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                          {booking.tutorPhone}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Email */}

                  {booking.tutorEmail && (
                    <div className="mt-4 flex items-center gap-3">
                      <Mail
                        size={17}
                        className="shrink-0 text-slate-400"
                      />

                      <div className="min-w-0">
                        <p className="text-xs text-slate-400">
                          Email
                        </p>

                        <p className="truncate text-sm font-semibold text-slate-700 dark:text-slate-200">
                          {booking.tutorEmail}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Location */}

                  {booking.location && (
                    <div className="mt-4 flex items-center gap-3">
                      <MapPin
                        size={17}
                        className="shrink-0 text-slate-400"
                      />

                      <div>
                        <p className="text-xs text-slate-400">
                          Location
                        </p>

                        <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                          {booking.location}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Booking Info */}

                  <div className="mt-5 flex items-center gap-3 rounded-xl bg-blue-50 p-4 dark:bg-blue-500/10">
                    <Clock
                      size={18}
                      className="shrink-0 text-blue-600 dark:text-blue-400"
                    />

                    <div>
                      <p className="text-xs text-blue-600 dark:text-blue-400">
                        Booking Status
                      </p>

                      <p className="mt-0.5 text-sm font-bold capitalize text-blue-700 dark:text-blue-300">
                        {booking.status || "booked"}
                      </p>
                    </div>
                  </div>

                  {/* Delete */}

                  <div className="mt-5">
                    <CancelBookingButton
  bookingId={booking._id}
  status={booking.status}
  onCancelled={fetchBookings}
/>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
};

export default Page;