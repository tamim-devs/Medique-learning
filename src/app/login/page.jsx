"use client";

import Link from "next/link";
import {
  GraduationCap,
  Eye,
  EyeOff,
  LogIn,
  ArrowLeft,
} from "lucide-react";
import { useState } from "react";
import { FaGoogle } from "react-icons/fa";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

const LoginPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
      const router = useRouter()
  const onSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    const formData = new FormData(e.currentTarget);

    const email = formData.get("email");
    const password = formData.get("password");
  
    const { data, error } = await authClient.signIn.email({
      email,
      password,
    });

    if (data) {
        router.push('/')
    }
    if (error) {
        toast.error(error.message)
    }
    console.log("LOGIN DATA:", data);
    console.log("LOGIN ERROR:", error);

    setLoading(false);

    if (error) {
      alert(error.message || "Login failed");
      return;
    }

    // Login successful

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
                  Welcome Back
                </p>

                <h1 className="text-4xl font-bold leading-[1.1] lg:text-5xl xl:text-6xl">
                  Continue your
                  <br />
                  <span className="text-blue-400">
                    learning journey.
                  </span>
                </h1>

                <p className="mt-5 max-w-md text-sm leading-7 text-white/70 lg:text-base">
                  Sign in to access your tutors, manage your
                  learning sessions, and continue growing your
                  skills with MediQueue.
                </p>
              </div>

              {/* Bottom */}
              <div className="flex items-center gap-3 text-xs text-white/60 sm:text-sm">
                <div className="h-px w-10 bg-white/30" />
                <span>Learn smarter. Grow faster.</span>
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
                  <LogIn size={23} />
                </div>

                <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                  Welcome back
                </h1>

                <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
                  Sign in to continue to your MediQueue account.
                </p>
              </div>

              {/* ================= FORM ================= */}
              <form
                onSubmit={onSubmit}
                className="space-y-4 sm:space-y-5"
              >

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
                    required
                    placeholder="you@example.com"
                    className="h-11 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 sm:h-12 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:placeholder:text-slate-500"
                  />
                </div>

                {/* Password */}
                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <label
                      htmlFor="password"
                      className="block text-sm font-semibold text-slate-700 dark:text-slate-200"
                    >
                      Password
                    </label>

                    <button
                      type="button"
                      className="text-xs font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400"
                    >
                      Forgot password?
                    </button>
                  </div>

                  <div className="relative">
                    <input
                      id="password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      required
                      placeholder="Enter your password"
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
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={loading}
                  className="flex h-11 w-full items-center justify-center rounded-xl bg-blue-600 px-4 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60 sm:h-12"
                >
                  {loading ? "Signing in..." : "Sign In"}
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
                className="flex h-11 w-full items-center justify-center gap-3 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-700 transition hover:bg-slate-50 sm:h-12 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <FaGoogle className="text-base" />
                Continue with Google
              </button>

              {/* Register */}
              <p className="mt-6 text-center text-sm text-slate-500 sm:mt-7 dark:text-slate-400">
                Don't have an account?{" "}

                <Link
                  href="/signup"
                  className="font-semibold text-blue-600 transition hover:text-blue-700 dark:text-blue-400"
                >
                  Create Account
                </Link>
              </p>

            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default LoginPage;