"use client";

import { authClient } from "@/lib/auth-client";
import { addBooking } from "@/lib/tutor/action";
import {
  CalendarDays,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";

const BookingCard = ({
  id,
  name,
  image,
  hourlyRate,
  totalSlot = 0,
  available = true,
  nextAvailable = "Available now",
  email,
  phone,
  location,
}) => {
  const [loading, setLoading] = useState(false);

  const { data: session } = authClient.useSession();
  const user = session?.user;

  const handleBook = async () => {
    if (!user) {
      toast.error("Please login before booking a session.");
      return;
    }

    if (!available) {
      toast.error("This tutor is currently unavailable.");
      return;
    }

    if (totalSlot <= 0) {
      toast.error("No available slots left.");
      return;
    }

    const bookingData = {
      tutorId: id,
      tutorName: name,
      tutorPhone: phone,
      tutorImage: image || "",
      studentId: user.id,
      studentName: user.name,
      studentEmail: user.email,
      studentImage: user.image || "",

      hourlyRate,

      status: "booked",
    };

    try {
     setLoading(true);

      const result = await addBooking(bookingData);

      console.log("Booking result:", result);

      toast.success("Session booked successfully!");

    } catch (error) {
      console.error("Booking error:", error);
      toast.error(error.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <aside className="lg:sticky lg:top-6 lg:self-start">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900">

        {/* Price */}
        <div className="flex items-end justify-between border-b border-slate-100 pb-5 dark:border-slate-800">
          <div>
            <p className="text-sm text-slate-400">
              Session price
            </p>

            <div className="mt-1">
              <span className="text-3xl font-bold text-slate-900 dark:text-white">
                ${hourlyRate || 0}
              </span>

              <span className="ml-1 text-sm text-slate-400">
                / hour
              </span>
            </div>
          </div>

          <div
            className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
              available && totalSlot > 0
                ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400"
                : "bg-slate-100 text-slate-500 dark:bg-slate-800"
            }`}
          >
            {available && totalSlot > 0
              ? "Available"
              : "Unavailable"}
          </div>
        </div>

        {/* Slots */}
        <div className="mt-5 rounded-xl bg-blue-50 p-4 dark:bg-blue-500/10">
          <p className="text-xs text-blue-600 dark:text-blue-400">
            Available Slots
          </p>

          <p className="mt-1 text-lg font-bold text-blue-700 dark:text-blue-300">
            {totalSlot}
          </p>
        </div>

        {/* Next Available */}
        {available && totalSlot > 0 && (
          <div className="mt-4 flex items-center gap-3 rounded-xl bg-emerald-50 p-4 dark:bg-emerald-500/10">
            <CalendarDays
              size={19}
              className="shrink-0 text-emerald-600 dark:text-emerald-400"
            />

            <div>
              <p className="text-xs text-emerald-600 dark:text-emerald-400">
                Next available
              </p>

              <p className="mt-0.5 text-sm font-semibold text-emerald-700 dark:text-emerald-300">
                {nextAvailable}
              </p>
            </div>
          </div>
        )}

        {/* Book Button */}
        <button
          type="button"
          onClick={handleBook}
          disabled={
            loading ||
            !available ||
            totalSlot <= 0
          }
          className={`mt-5 cursor-pointer flex h-12 w-full items-center justify-center rounded-xl px-5 text-sm font-semibold text-white transition ${
            available &&
            totalSlot > 0 &&
            !loading
              ? "bg-blue-600 shadow-lg shadow-blue-600/20 hover:bg-blue-700"
              : "cursor-not-allowed bg-slate-300 dark:bg-slate-700"
          }`}
        >
          {loading
            ? "Booking..."
            : !available
              ? "Unavailable"
              : totalSlot <= 0
                ? "Fully Booked"
                : "Book a Session"}
        </button>

        {/* Contact */}
        <div className="mt-5 space-y-3 border-t border-slate-100 pt-5 dark:border-slate-800">

          {email && (
            <a
              href={`mailto:${email}`}
              className="flex items-center gap-3 text-sm text-slate-500 transition hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400"
            >
              <Mail size={17} />

              <span className="truncate">
                {email}
              </span>
            </a>
          )}

          {phone && (
            <a
              href={`tel:${phone}`}
              className="flex items-center gap-3 text-sm text-slate-500 transition hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400"
            >
              <Phone size={17} />

              <span>{phone}</span>
            </a>
          )}

          <div className="flex items-center gap-3 text-sm text-slate-500 dark:text-slate-400">
            <MapPin size={17} />

            <span>
              {location || "Location not specified"}
            </span>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default BookingCard;