"use client";

import Link from "next/link";
import {
  GraduationCap,
  Eye,
  EyeOff,
  UserPlus,
  ArrowLeft,
} from "lucide-react";
import { useState } from "react";
import { FaGoogle } from "react-icons/fa";
import { authClient } from "@/lib/auth-client";
import { redirect } from "next/navigation";

const SignupPage = () => {
  const [showPassword, setShowPassword] = useState(false);

  const onSubmit = async (e) => {
  e.preventDefault();

  const formData = new FormData(e.currentTarget);
  const user = Object.fromEntries(formData.entries());

  console.log("FORM DATA:", user);

  const { data, error } = await authClient.signUp.email({
    email: user.email,
    password: user.password,
    name: user.name,
    image: user.image,
  });


  if (data) {
    redirect('/')
  }

  if (error) {
    alert("Error")
  }
  console.log("DATA:", data);
  console.log("ERROR:", error);
  console.log("ERROR MESSAGE:", error?.message);
  console.log("ERROR CODE:", error?.code);
  console.log("ERROR STATUS:", error?.status);
};

const handleGoogleSignin = async()=>{
await authClient.signIn.social({
  provider: 'google'
})
}

  return (
    <main className="min-h-[calc(100vh-72px)] bg-slate-50 px-3 py-6 dark:bg-slate-950 sm:px-5 sm:py-10 lg:px-8">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl dark:border-slate-800 dark:bg-slate-900 sm:rounded-3xl">

        <div className="grid md:grid-cols-2">

          {/* ================= LEFT SIDE ================= */}
          <div className="relative hidden min-h-[680px] overflow-hidden md:block">
            {/* Background */}
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage:
                  "url('/assets/tutor-banner-2.jpg')",
              }}
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-slate-950/70" />

            {/* Content */}
            <div className="relative z-10 flex h-full flex-col justify-between p-8 text-white lg:p-12">

              {/* Logo */}
              <Link
                href="/"
                className="flex w-fit items-center gap-3"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 shadow-lg shadow-blue-600/20">
                  <GraduationCap size={25} />
                </div>

                <div>
                  <h2 className="text-xl font-bold">
                    Medi<span className="text-blue-400">Queue</span>
                  </h2>

                  <p className="text-xs text-white/60">
                    Learn. Book. Grow.
                  </p>
                </div>
              </Link>

              {/* Main Text */}
              <div className="max-w-lg">
                <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-blue-400 lg:text-sm">
                  Start Your Journey
                </p>

                <h1 className="text-4xl font-bold leading-[1.1] lg:text-5xl xl:text-6xl">
                  Learn from the
                  <br />
                  <span className="text-blue-400">
                    best tutors.
                  </span>
                </h1>

                <p className="mt-5 max-w-md text-sm leading-7 text-white/70 lg:text-base">
                  Join MediQueue and discover experienced tutors,
                  flexible learning sessions, and a better way to
                  achieve your learning goals.
                </p>
              </div>

              {/* Bottom */}
              <div className="flex items-center gap-3 text-xs text-white/60 sm:text-sm">
                <div className="h-px w-10 bg-white/30" />
                <span>Build your future through learning</span>
              </div>
            </div>
          </div>

          {/* ================= RIGHT SIDE ================= */}
          <div className="flex items-center justify-center px-5 py-8 sm:px-8 sm:py-10 lg:px-12 xl:px-16">

            <div className="w-full max-w-md">

              {/* Mobile Back */}
              <Link
                href="/"
                className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-blue-600 md:hidden dark:text-slate-400 dark:hover:text-blue-400"
              >
                <ArrowLeft size={16} />
                Back to Home
              </Link>

              {/* Mobile Logo */}
              <div className="mb-7 flex items-center gap-3 md:hidden">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white">
                  <GraduationCap size={22} />
                </div>

                <div>
                  <h2 className="font-bold text-slate-900 dark:text-white">
                    Medi<span className="text-blue-600">Queue</span>
                  </h2>

                  <p className="text-[10px] text-slate-400">
                    Learn. Book. Grow.
                  </p>
                </div>
              </div>

              {/* Heading */}
              <div className="mb-7 sm:mb-8">

                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400 sm:h-12 sm:w-12">
                  <UserPlus size={23} />
                </div>

                <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                  Create your account
                </h1>

                <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
                  Join MediQueue and start your learning journey
                  today.
                </p>
              </div>

              {/* ================= FORM ================= */}
              <form onSubmit={onSubmit} className="space-y-4 sm:space-y-5">

                {/* Name */}
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200"
                  >
                    Full Name
                  </label>

                  <input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Enter your full name"
                    className="h-11 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 sm:h-12 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:placeholder:text-slate-500"
                  />
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200"
                  >
                    Email Address
                  </label>

                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    className="h-11 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 sm:h-12 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:placeholder:text-slate-500"
                  />
                </div>

                {/* Photo URL */}
                <div>
                  <label
                    htmlFor="photo"
                    className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200"
                  >
                    Photo URL
                  </label>

                  <input
                    id="image"
                    name="image"
                    type="url"
                    placeholder="https://example.com/photo.jpg"
                    className="h-11 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 sm:h-12 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:placeholder:text-slate-500"
                  />
                </div>

                {/* Password */}
                <div>
                  <label
                    htmlFor="password"
                    className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200"
                  >
                    Password
                  </label>

                  <div className="relative">
                    <input
                      id="password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Create a strong password"
                      className="h-11 w-full rounded-xl border border-slate-200 bg-white px-4 pr-12 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 sm:h-12 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:placeholder:text-slate-500"
                    />

                    <button
                      type="button"
                      onClick={() =>
                        setShowPassword(!showPassword)
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-slate-700 dark:hover:text-white"
                      aria-label={
                        showPassword
                          ? "Hide password"
                          : "Show password"
                      }
                    >
                      {showPassword ? (
                        <EyeOff size={18} />
                      ) : (
                        <Eye size={18} />
                      )}
                    </button>
                  </div>

                  <p className="mt-2 text-[11px] leading-5 text-slate-400 sm:text-xs">
                    At least 6 characters with uppercase and
                    lowercase letters.
                  </p>
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="flex h-11 w-full items-center justify-center rounded-xl bg-blue-600 px-4 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700 active:scale-[0.99] sm:h-12"
                >
                  Create Account
                </button>
              </form>

              {/* Divider */}
              <div className="my-6 flex items-center gap-4 sm:my-7">
                <div className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />

                <span className="text-[11px] text-slate-400">
                  OR
                </span>

                <div className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />
              </div>

              {/* Google */}
              <button
              onClick={handleGoogleSignin}
                type="button"
                className="flex cursor-pointer h-11 w-full items-center justify-center gap-3 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-700 transition hover:bg-slate-50 sm:h-12 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <FaGoogle className="text-base" />
                Continue with Google
              </button>

              {/* Login */}
              <p className="mt-6 text-center text-sm text-slate-500 sm:mt-7 dark:text-slate-400">
                Already have an account?{" "}

                <Link
                  href="/login"
                  className="font-semibold text-blue-600 transition hover:text-blue-700 dark:text-blue-400"
                >
                  Login
                </Link>
              </p>

            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default SignupPage;