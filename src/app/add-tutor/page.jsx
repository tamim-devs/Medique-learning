"use client";

import Link from "next/link";
import {
  ArrowLeft,
  UserPlus,
  Save,
  Upload,

  Mail,
  Phone,
  MapPin,
  BookOpen,
  CalendarDays,
  CheckCircle,
  DollarSign,
  GraduationCap,
} from "lucide-react";
import toast from "react-hot-toast";
import { imageUpload } from "@/utils/imgUpload";
import { addTutor } from "@/lib/tutor/action";

const AddTutorPage = () => {

  const onSubmit = async(e)=>{
    e.preventDefault()
   
    try {
    const formData = new FormData(e.currentTarget)
    const tutor = Object.fromEntries(formData.entries())
    const image = formData.get("image");

    let imageUrl = "";

    if (image && image instanceof File && image.size > 0) {
      const imageData = await imageUpload(image);

      tutor.image = imageData.display_url;
    } else {
      tutor.image = "";
    }

   
  tutor.hourlyRate = Number(tutor.hourlyRate) || 0;
tutor.totalSlot = Number(tutor.totalSlot) || 0;
tutor.available = tutor.available === "true";
    

    console.log("TUTOR DATA:", tutor);

   await addTutor(tutor)

 toast.success("Tutor added successfully!");
    } catch (error) {
      toast.error(error.message)
    }


  }

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-6 dark:bg-slate-950 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">

        {/* Header */}
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <Link
              href="/dashboard/tutors"
              className="mb-3 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400"
            >
              <ArrowLeft size={16} />
              Back to Tutors
            </Link>

            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-600/20">
                <UserPlus size={22} />
              </div>

              <div>
                <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                  Add New Tutor
                </h1>

                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  Create a tutor account and add their teaching details.
                </p>
              </div>
            </div>
          </div>

          
        </div>

        {/* Form */}
        <form
          id="tutor-form"
          className="space-y-6"
          onSubmit={onSubmit}
        >

          {/* Personal Information */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-7">
            <div className="mb-6">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Personal Information
              </h2>

              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                Enter the tutor's basic information.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-2">

              {/* Full Name */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200">
                  Full Name
                </label>

                <div className="relative">
                  <UserPlus
                    size={18}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    name="name"
                    type="text"
                    placeholder="Enter tutor name"
                    required
                    className="h-12 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200">
                  Email Address
                </label>

                <div className="relative">
                  <Mail
                    size={18}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    name="email"
                    type="email"
                    placeholder="tutor@example.com"
                    required
                    className="h-12 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                  />
                </div>
              </div>

              {/* Phone */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200">
                  Phone Number
                </label>

                <div className="relative">
                  <Phone
                    size={18}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    name="phone"
                    type="tel"
                    placeholder="+880 1XXXXXXXXX"
                    className="h-12 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                  />
                </div>
              </div>

              {/* Location */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200">
                  Location
                </label>

                <div className="relative">
                  <MapPin
                    size={18}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    name="location"
                    type="text"
                    placeholder="Dhaka, Bangladesh"
                    className="h-12 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Teaching Information */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-7">
            <div className="mb-6">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Teaching Details
              </h2>

              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                Add subjects, experience and pricing information.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-2">

              {/* Subject */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200">
                  Subject
                </label>

                <div className="relative">
                  <BookOpen
                    size={18}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    name="subject"
                    type="text"
                    placeholder="e.g. Mathematics"
                    required
                    className="h-12 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                  />
                </div>
              </div>

              {/* Experience */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200">
                  Experience
                </label>

                <select
                  name="experience"
                  className="h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                >
                  <option value="">Select experience</option>
                  <option value="0-1">Less than 1 year</option>
                  <option value="1-3">1–3 years</option>
                  <option value="3-5">3–5 years</option>
                  <option value="5-10">5–10 years</option>
                  <option value="10+">10+ years</option>
                </select>
              </div>

              {/* Hourly Rate */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200">
                  Hourly Rate
                </label>

                <div className="relative">
                  <DollarSign
                    size={18}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    name="hourlyRate"
                    type="number"
                    min="0"
                    placeholder="25"
                    className="h-12 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                  />
                </div>
              </div>



              {/* Qualification  */}

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200">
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
                    placeholder="Enter your Qualification"
                    className="h-12 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                  />
                  
                </div>
              </div>
              
              {/* Total Slots */}
<div>
  <label className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200">
    Total Slots
  </label>

  <div className="relative">
    <CalendarDays
      size={18}
      className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
    />

    <input
      name="totalSlot"
      type="number"
      min="1"
      placeholder="e.g. 10"
      required
      className="h-12 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
    />
  </div>
</div>

{/* Availability */}
<div>
  <label className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200">
    Availability
  </label>

  <div className="relative">
    <CheckCircle
      size={18}
      className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
    />

    <select
      name="available"
      defaultValue="true"
      className="h-12 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
    >
      <option value="true">Available</option>
      <option value="false">Unavailable</option>
    </select>
  </div>
</div>

{/* Next Available */}
<div>
  <label className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200">
    Next Available
  </label>

  <div className="relative">
    <CalendarDays
      size={18}
      className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
    />

    <input
      name="nextAvailable"
      type="text"
      placeholder="e.g. Available now"
      defaultValue="Available now"
      className="h-12 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
    />
  </div>
</div>
             

              {/* Bio */}
              <div className="md:col-span-2">
                <label className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200">
                  About Tutor
                </label>

                <textarea
                  name="bio"
                  rows={5}
                  placeholder="Write a short description about the tutor..."
                  className="w-full resize-none rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
              </div>
            </div>
          </section>

          {/* Profile Image */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-7">
            <div className="mb-6">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Profile Image
              </h2>

              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                Add a profile image for this tutor.
              </p>
            </div>

            <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-200 px-6 py-10 text-center transition hover:border-blue-400 hover:bg-blue-50/50 dark:border-slate-700 dark:hover:border-blue-500 dark:hover:bg-blue-500/5">
              <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                <Upload size={24} />
              </div>

              <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                Upload tutor photo
              </p>

              <p className="mt-1 text-xs text-slate-400">
                PNG, JPG or WEBP · Max 5MB
              </p>

              <input
                type="file"
                name="image"
                accept="image/png,image/jpeg,image/webp"
                className="hidden"
              />
            </label>
          </section>

          {/* Bottom Actions */}
          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <Link
              href="/dashboard/tutors"
              className="flex h-12 items-center justify-center rounded-xl border border-slate-200 bg-white px-6 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              Cancel
            </Link>

            <button
              type="submit"
              className="flex h-12 items-center justify-center gap-2 rounded-xl bg-blue-600 px-7 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700"
            >
              <Save size={17} />
              Add Tutor
            </button>
          </div>
        </form>
      </div>
    </main>
  );
};

export default AddTutorPage;