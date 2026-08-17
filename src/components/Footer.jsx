"use client";

import Link from "next/link";

import { Mail, MapPin, Phone, GraduationCap } from "lucide-react";
import { FaFacebook, FaInstagram, FaLinkedin } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="mt-20 border-t border-slate-200 bg-slate-950 px-4 py-12 text-slate-400 sm:px-6 sm:py-16 md:px-10 lg:px-16 dark:border-slate-800">
      <div className="mx-auto max-w-7xl">

        {/* ================= TOP ================= */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12">

          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">

            <Link
              href="/"
              className="flex w-fit items-center gap-3"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white">
                <GraduationCap size={22} />
              </div>

              <div>
                <h2 className="text-2xl font-bold tracking-tight text-white">
                  Medi<span className="text-blue-500">Queue</span>
                </h2>

                <p className="text-[10px] uppercase tracking-widest text-slate-500">
                  Learn. Book. Grow.
                </p>
              </div>
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-7 text-slate-400">
              Connect with experienced tutors, book flexible learning
              sessions, and make your learning journey simple and
              organized.
            </p>

            {/* Social */}
            <div className="mt-6 flex gap-3">

              <a
                href="#"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-800 transition-all duration-200 hover:border-blue-500 hover:bg-blue-600 hover:text-white"
              >
                <FaFacebook size={17} />
              </a>

              <a
                href="#"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-800 transition-all duration-200 hover:border-blue-500 hover:bg-blue-600 hover:text-white"
              >
                <FaInstagram size={18} />
              </a>

              <a
                href="#"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-800 transition-all duration-200 hover:border-blue-500 hover:bg-blue-600 hover:text-white"
              >
                <FaLinkedin size={18} />
              </a>

            </div>
          </div>

          {/* Learning */}
          <div>
            <h3 className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-white">
              Learning
            </h3>

            <ul className="space-y-3 text-sm">
              <li>
                <Link
                  href="/tutors"
                  className="transition hover:text-blue-400"
                >
                  Find Tutors
                </Link>
              </li>

              <li>
                <Link
                  href="/tutors"
                  className="transition hover:text-blue-400"
                >
                  Browse Subjects
                </Link>
              </li>

              <li>
                <Link
                  href="/my-booked-sessions"
                  className="transition hover:text-blue-400"
                >
                  My Sessions
                </Link>
              </li>

              <li>
                <Link
                  href="/"
                  className="transition hover:text-blue-400"
                >
                  How It Works
                </Link>
              </li>
            </ul>
          </div>

          {/* Tutors */}
          <div>
            <h3 className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-white">
              For Tutors
            </h3>

            <ul className="space-y-3 text-sm">
              <li>
                <Link
                  href="/add-tutor"
                  className="transition hover:text-blue-400"
                >
                  Become a Tutor
                </Link>
              </li>

              <li>
                <Link
                  href="/my-tutors"
                  className="transition hover:text-blue-400"
                >
                  Manage Tutors
                </Link>
              </li>

              <li>
                <Link
                  href="/profile"
                  className="transition hover:text-blue-400"
                >
                  My Profile
                </Link>
              </li>

              <li>
                <Link
                  href="/"
                  className="transition hover:text-blue-400"
                >
                  Tutor Guidelines
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-white">
              Contact Us
            </h3>

            <ul className="space-y-4 text-sm">

              <li className="flex items-start gap-3">
                <MapPin
                  size={18}
                  className="mt-0.5 shrink-0 text-blue-500"
                />

                <span>Dhaka, Bangladesh</span>
              </li>

              <li className="flex items-center gap-3">
                <Phone
                  size={18}
                  className="shrink-0 text-blue-500"
                />

                <a
                  href="tel:+8801234567890"
                  className="transition hover:text-white"
                >
                  +880 1234-567890
                </a>
              </li>

              <li className="flex items-center gap-3">
                <Mail
                  size={18}
                  className="shrink-0 text-blue-500"
                />

                <a
                  href="mailto:support@mediqueue.com"
                  className="break-all transition hover:text-white"
                >
                  support@mediqueue.com
                </a>
              </li>

            </ul>
          </div>
        </div>

        {/* ================= NEWSLETTER ================= */}
        <div className="mt-12 rounded-2xl border border-slate-800 bg-slate-900/60 p-5 sm:mt-14 sm:p-6 md:p-8">

          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">

            <div>
              <h3 className="text-lg font-semibold text-white">
                Stay connected with MediQueue
              </h3>

              <p className="mt-2 max-w-lg text-sm leading-6 text-slate-400">
                Get useful learning tips and updates from our
                platform.
              </p>
            </div>

            <div className="flex w-full max-w-md overflow-hidden rounded-xl border border-slate-700 bg-slate-950">

              <input
                type="email"
                placeholder="Enter your email"
                className="min-w-0 flex-1 bg-transparent px-3 py-3 text-sm text-white outline-none placeholder:text-slate-500 sm:px-4"
              />

              <button
                type="button"
                className="shrink-0 bg-blue-600 px-4 text-sm font-semibold text-white transition hover:bg-blue-700 sm:px-5"
              >
                Subscribe
              </button>

            </div>
          </div>
        </div>

        {/* ================= BOTTOM ================= */}
        <div className="mt-8 flex flex-col gap-5 border-t border-slate-800 pt-6 sm:mt-10 md:flex-row md:items-center md:justify-between">

          <p className="text-center text-xs sm:text-sm md:text-left">
            © 2026 MediQueue. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-5 text-xs sm:gap-6 sm:text-sm">

            <Link
              href="/"
              className="transition hover:text-white"
            >
              Privacy Policy
            </Link>

            <Link
              href="/"
              className="transition hover:text-white"
            >
              Terms of Service
            </Link>

            <a
              href="#"
              aria-label="X"
              className="font-semibold text-white transition hover:text-blue-400"
            >
              𝕏
            </a>

          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;