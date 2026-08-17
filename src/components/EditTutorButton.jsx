"use client";

import { useState } from "react";
import {
  Pencil,
  X,
  Save,
  User,
  Mail,
  Phone,
  MapPin,
  BookOpen,
  Clock,
  DollarSign,
  GraduationCap,
  Upload,
  CalendarDays,
  CheckCircle,
} from "lucide-react";
import toast from "react-hot-toast";
import { updateTutor } from "@/lib/tutor/action";
import { imageUpload } from "@/utils/imgUpload";

const EditTutorButton = ({ tutor }) => {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const formData = new FormData(e.currentTarget);

      const updatedTutor = Object.fromEntries(
        formData.entries()
      );

      // ================= IMAGE =================
      const image = formData.get("image");

      if (
        image &&
        image instanceof File &&
        image.size > 0
      ) {
        const imageData = await imageUpload(image);

        updatedTutor.image = imageData.display_url;
      } else {
        updatedTutor.image = tutor.image || "";
      }

      // ================= NUMBER =================
      updatedTutor.hourlyRate =
        Number(updatedTutor.hourlyRate) || 0;

      updatedTutor.totalSlot =
        Number(updatedTutor.totalSlot) || 0;

      // ================= BOOLEAN =================
      updatedTutor.available =
        updatedTutor.available === "true";

      console.log("UPDATED TUTOR:", updatedTutor);

      const result = await updateTutor(
        tutor._id,
        updatedTutor
      );

      if (!result?.acknowledged) {
        throw new Error("Tutor update failed");
      }

      toast.success("Tutor updated successfully!");

      setOpen(false);

      window.location.reload();
    } catch (error) {
      console.error("Update tutor error:", error);

      toast.error(
        error.message || "Failed to update tutor"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* ================= EDIT BUTTON ================= */}

      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-2 rounded-lg bg-blue-50 px-3 py-2 text-sm font-semibold text-blue-600 transition hover:bg-blue-100 dark:bg-blue-500/10 dark:text-blue-400 dark:hover:bg-blue-500/20"
      >
        <Pencil size={16} />
        Edit
      </button>

      {/* ================= MODAL ================= */}

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white shadow-2xl dark:bg-slate-900">

            {/* ================= HEADER ================= */}

            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-white px-6 py-5 dark:border-slate-800 dark:bg-slate-900">
              <div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                  Edit Tutor
                </h2>

                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  Update tutor information
                </p>
              </div>

              <button
                type="button"
                onClick={() => setOpen(false)}
                className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-slate-800 dark:hover:text-white"
              >
                <X size={20} />
              </button>
            </div>

            {/* ================= FORM ================= */}

            <form
              onSubmit={handleSubmit}
              className="space-y-6 p-6"
            >

              {/* ================= PERSONAL INFORMATION ================= */}

              <div>
                <h3 className="mb-4 text-base font-bold text-slate-900 dark:text-white">
                  Personal Information
                </h3>

                <div className="grid gap-5 md:grid-cols-2">

                  {/* NAME */}

                  <div>
                    <label className="mb-2 block text-sm font-semibold">
                      Full Name
                    </label>

                    <div className="relative">
                      <User
                        size={17}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                      />

                      <input
                        name="name"
                        type="text"
                        defaultValue={tutor.name || ""}
                        required
                        className="h-11 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 text-sm outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                      />
                    </div>
                  </div>

                  {/* EMAIL */}

                  <div>
                    <label className="mb-2 block text-sm font-semibold">
                      Email Address
                    </label>

                    <div className="relative">
                      <Mail
                        size={17}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                      />

                      <input
                        name="email"
                        type="email"
                        defaultValue={tutor.email || ""}
                        required
                        className="h-11 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 text-sm outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                      />
                    </div>
                  </div>

                  {/* PHONE */}

                  <div>
                    <label className="mb-2 block text-sm font-semibold">
                      Phone Number
                    </label>

                    <div className="relative">
                      <Phone
                        size={17}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                      />

                      <input
                        name="phone"
                        type="tel"
                        defaultValue={tutor.phone || ""}
                        className="h-11 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 text-sm outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                      />
                    </div>
                  </div>

                  {/* LOCATION */}

                  <div>
                    <label className="mb-2 block text-sm font-semibold">
                      Location
                    </label>

                    <div className="relative">
                      <MapPin
                        size={17}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                      />

                      <input
                        name="location"
                        type="text"
                        defaultValue={tutor.location || ""}
                        className="h-11 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 text-sm outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                      />
                    </div>
                  </div>

                </div>
              </div>

              {/* ================= TEACHING INFORMATION ================= */}

              <div>
                <h3 className="mb-4 text-base font-bold text-slate-900 dark:text-white">
                  Teaching Details
                </h3>

                <div className="grid gap-5 md:grid-cols-2">

                  {/* SUBJECT */}

                  <div>
                    <label className="mb-2 block text-sm font-semibold">
                      Subject
                    </label>

                    <div className="relative">
                      <BookOpen
                        size={17}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                      />

                      <input
                        name="subject"
                        type="text"
                        defaultValue={tutor.subject || ""}
                        required
                        className="h-11 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 text-sm outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                      />
                    </div>
                  </div>

                  {/* EXPERIENCE */}

                  <div>
                    <label className="mb-2 block text-sm font-semibold">
                      Experience
                    </label>

                    <div className="relative">
                      <Clock
                        size={17}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                      />

                      <select
                        name="experience"
                        defaultValue={tutor.experience || ""}
                        className="h-11 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 text-sm outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                      >
                        <option value="">
                          Select experience
                        </option>

                        <option value="0-1">
                          Less than 1 year
                        </option>

                        <option value="1-3">
                          1–3 years
                        </option>

                        <option value="3-5">
                          3–5 years
                        </option>

                        <option value="5-10">
                          5–10 years
                        </option>

                        <option value="10+">
                          10+ years
                        </option>
                      </select>
                    </div>
                  </div>

                  {/* HOURLY RATE */}

                  <div>
                    <label className="mb-2 block text-sm font-semibold">
                      Hourly Rate
                    </label>

                    <div className="relative">
                      <DollarSign
                        size={17}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                      />

                      <input
                        name="hourlyRate"
                        type="number"
                        min="0"
                        defaultValue={
                          tutor.hourlyRate || 0
                        }
                        className="h-11 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 text-sm outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                      />
                    </div>
                  </div>

                  {/* QUALIFICATION */}

                  <div>
                    <label className="mb-2 block text-sm font-semibold">
                      Qualification
                    </label>

                    <div className="relative">
                      <GraduationCap
                        size={17}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                      />

                      <input
                        name="qualification"
                        type="text"
                        defaultValue={
                          tutor.qualification || ""
                        }
                        className="h-11 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 text-sm outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                      />
                    </div>
                  </div>

                  {/* TOTAL SLOT */}

                  <div>
                    <label className="mb-2 block text-sm font-semibold">
                      Total Slots
                    </label>

                    <div className="relative">
                      <CalendarDays
                        size={17}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                      />

                      <input
                        name="totalSlot"
                        type="number"
                        min="0"
                        defaultValue={
                          tutor.totalSlot || 0
                        }
                        required
                        className="h-11 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 text-sm outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                      />
                    </div>
                  </div>

                  {/* AVAILABLE */}

                  <div>
                    <label className="mb-2 block text-sm font-semibold">
                      Availability
                    </label>

                    <div className="relative">
                      <CheckCircle
                        size={17}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                      />

                      <select
                        name="available"
                        defaultValue={
                          tutor.available
                            ? "true"
                            : "false"
                        }
                        className="h-11 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 text-sm outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                      >
                        <option value="true">
                          Available
                        </option>

                        <option value="false">
                          Unavailable
                        </option>
                      </select>
                    </div>
                  </div>

                  {/* NEXT AVAILABLE */}

                  <div className="md:col-span-2">
                    <label className="mb-2 block text-sm font-semibold">
                      Next Available
                    </label>

                    <div className="relative">
                      <CalendarDays
                        size={17}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                      />

                      <input
                        name="nextAvailable"
                        type="text"
                        defaultValue={
                          tutor.nextAvailable ||
                          "Available now"
                        }
                        placeholder="e.g. Available now"
                        className="h-11 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 text-sm outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                      />
                    </div>
                  </div>

                </div>
              </div>

              {/* ================= BIO ================= */}

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  About Tutor
                </label>

                <textarea
                  name="bio"
                  rows={4}
                  defaultValue={tutor.bio || ""}
                  placeholder="Write a short description about the tutor..."
                  className="w-full resize-none rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
              </div>

              {/* ================= IMAGE ================= */}

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Change Profile Image
                </label>

                <div className="rounded-xl border-2 border-dashed border-slate-200 p-5 dark:border-slate-700">

                  {tutor.image && (
                    <img
                      src={tutor.image}
                      alt={tutor.name || "Tutor"}
                      className="mb-4 h-20 w-20 rounded-xl object-cover"
                    />
                  )}

                  <div className="flex items-center gap-3">
                    <Upload
                      size={20}
                      className="text-slate-400"
                    />

                    <input
                      type="file"
                      name="image"
                      accept="image/png,image/jpeg,image/webp"
                      className="text-sm"
                    />
                  </div>
                </div>
              </div>

              {/* ================= ACTIONS ================= */}

              <div className="flex flex-col-reverse gap-3 border-t border-slate-200 pt-5 sm:flex-row sm:justify-end dark:border-slate-800">

                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  disabled={loading}
                  className="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Save size={17} />

                  {loading
                    ? "Updating..."
                    : "Save Changes"}
                </button>

              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default EditTutorButton;