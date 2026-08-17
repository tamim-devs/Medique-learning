"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { cancelBooking } from "@/lib/tutor/api";
import { XCircle } from "lucide-react";

const CancelBookingButton = ({ bookingId, onCancelled, status }) => {
  const [loading, setLoading] = useState(false);

  const handleCancel = async () => {
    const confirmed = window.confirm(
      "Are you sure you want to cancel this booking?"
    );

    if (!confirmed) return;

    try {
      setLoading(true);

      const result = await cancelBooking(bookingId);

      if (!result?.success) {
        throw new Error(
          result?.message || "Failed to cancel booking"
        );
      }

      toast.success("Booking cancelled successfully!");

      if (onCancelled) {
        onCancelled();
      }
    } catch (error) {
      console.error("Cancel booking error:", error);

      toast.error(
        error.message || "Failed to cancel booking"
      );
    } finally {
      setLoading(false);
    }
  };

  if (status === "cancelled") {
    return (
      <button
        type="button"
        disabled
        className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-slate-100 px-4 text-sm font-semibold text-slate-500 dark:bg-slate-800 dark:text-slate-400"
      >
        <XCircle size={16} />
        Cancelled
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleCancel}
      disabled={loading}
      className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 text-sm font-semibold text-red-600 transition hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-60 dark:border-red-500/20 dark:bg-red-500/10 dark:text-red-400 dark:hover:bg-red-500/20"
    >
      <XCircle size={16} />

      {loading ? "Cancelling..." : "Cancel Booking"}
    </button>
  );
};

export default CancelBookingButton;