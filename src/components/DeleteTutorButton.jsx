"use client";

import { useState } from "react";
import { Trash2 } from "lucide-react";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";

const DeleteTutorButton = ({ tutorId }) => {
  const [open, setOpen] = useState(false);

const handleDelete = async () => {
  try {
    const { data: tokenData, error } = await authClient.token();

    if (error || !tokenData?.token) {
      throw new Error("Authentication token not found");
    }

    const res = await fetch(
      `${process.env.NEXT_PUBLIC_SERVER_URL}/api/tutor/${tutorId}`,
      {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${tokenData.token}`,
        },
      }
    );

    const result = await res.json();

    if (!res.ok) {
      throw new Error(result?.message || "Failed to delete tutor");
    }

    toast.success("Tutor deleted successfully!");

    setOpen(false);
    window.location.reload();
  } catch (error) {
    console.error("Delete tutor error:", error);
    toast.error(error.message || "Failed to delete tutor");
  }
};

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-2 rounded-lg bg-red-50 px-3 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-100"
      >
        <Trash2 size={16} />
        Delete
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl dark:bg-slate-900">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              Delete Tutor?
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Are you sure you want to delete this tutor? This action cannot
              be undone.
            </p>

            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() => setOpen(false)}
                className="rounded-lg border px-4 py-2 text-sm font-semibold"
              >
                Cancel
              </button>

              <button
                onClick={handleDelete}
                className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default DeleteTutorButton;