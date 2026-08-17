"use client";

import { authClient } from "@/lib/auth-client";
import { Avatar, Button } from "@heroui/react";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import {
  Moon,
  Sun,
  BookOpen,
  GraduationCap,
  Menu,
  X,
  LogOut,
  User,
} from "lucide-react";

const Navbar = () => {
  const { data: session } = authClient.useSession();
  const user = session?.user;


  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSignOut = async () => {
    await authClient.signOut();
    setMobileMenuOpen(false);
  };

  const [darkMode, setDarkMode] = useState(false);

useEffect(() => {
  const savedTheme = localStorage.getItem("theme");

  if (savedTheme === "dark") {
    setDarkMode(true);
    document.documentElement.classList.add("dark");
  } else {
    setDarkMode(false);
    document.documentElement.classList.remove("dark");
  }
}, []);;


const handleThemeToggle = () => {
  const nextMode = !darkMode;

  setDarkMode(nextMode);

  if (nextMode) {
    document.documentElement.classList.add("dark");
    localStorage.setItem("theme", "dark");
  } else {
    document.documentElement.classList.remove("dark");
    localStorage.setItem("theme", "light");
  }
};

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/90">
      <nav className="mx-auto max-w-7xl px-4 lg:px-6">

        {/* ================= DESKTOP / TOP BAR ================= */}
        <div className="flex h-18 items-center justify-between">

          {/* Logo */}
          <Link
            href="/"
            onClick={closeMobileMenu}
            className="flex shrink-0 items-center gap-2"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white shadow-sm">
              <GraduationCap size={24} />
            </div>

            <div className="leading-none">
              <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                Medi<span className="text-blue-600">Queue</span>
              </h1>

              <p className="mt-1 text-[10px] font-medium uppercase tracking-widest text-slate-400">
                Learn. Book. Grow.
              </p>
            </div>
          </Link>

          {/* ================= DESKTOP NAVIGATION ================= */}
          <div className="hidden items-center gap-1 md:flex">

            <Link
              href="/"
              className="rounded-lg px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-blue-50 hover:text-blue-600 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-blue-400"
            >
              Home
            </Link>

            <Link
              href="/tutors"
              className="rounded-lg px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-blue-50 hover:text-blue-600 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-blue-400"
            >
              Tutors
            </Link>

            {user && (
              <>
                <Link
                  href="/add-tutor"
                  className="rounded-lg px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-blue-50 hover:text-blue-600 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-blue-400"
                >
                  Add Tutor
                </Link>

                <Link
                  href="/my-tutors"
                  className="rounded-lg px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-blue-50 hover:text-blue-600 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-blue-400"
                >
                  My Tutors
                </Link>

                <Link
                  href="/my-booked-sessions"
                  className="flex items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-blue-50 hover:text-blue-600 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-blue-400"
                >
                  <BookOpen size={16} />
                  My Sessions
                </Link>
              </>
            )}
          </div>

          {/* ================= DESKTOP RIGHT SIDE ================= */}
          <div className="hidden items-center gap-3 md:flex">

            {/* Theme */}
       <button
  type="button"
  onClick={handleThemeToggle}
  className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-600 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
  aria-label="Toggle theme"
>
  {darkMode ? <Sun size={17} /> : <Moon size={17} />}
</button>

            {user ? (
              <div className="flex items-center gap-3">

                {/* Profile */}
                <Link
                  href="/profile"
                  className="flex items-center gap-2"
                >
                  <Avatar className="h-9 w-9">
                    <Avatar.Image
                      referrerPolicy="no-referrer"
                      alt={user.name || "User"}
                      src={user.image || ""}
                    />

                    <Avatar.Fallback>
                      {user.name?.charAt(0)?.toUpperCase() || "U"}
                    </Avatar.Fallback>
                  </Avatar>

                  <div className="hidden leading-tight lg:block">
                    <p className="max-w-24 truncate text-sm font-semibold text-slate-800 dark:text-white">
                      {user.name}
                    </p>

                    <p className="text-[11px] text-slate-400">
                      View Profile
                    </p>
                  </div>
                </Link>

                <Button
                  size="sm"
                  onClick={handleSignOut}
                  className="rounded-lg bg-slate-900 px-4 font-medium text-white hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200"
                >
                  Logout
                </Button>
              </div>
            ) : (
              <div className="flex items-center gap-2">

                <Link
                  href="/login"
                  className="rounded-lg px-4 py-2 text-sm font-semibold text-slate-700 transition hover:text-blue-600 dark:text-slate-200 dark:hover:text-blue-400"
                >
                  Login
                </Link>

                <Link
                  href="/signup"
                  className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
                >
                  Get Started
                </Link>

              </div>
            )}
          </div>

          {/* ================= MOBILE RIGHT ================= */}
          <div className="flex items-center gap-2 md:hidden">

            {/* Theme */}
            <button
              type="button"
              onClick={handleThemeToggle}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-600 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              aria-label="Toggle theme"
            >
        {darkMode ? <Sun size={17} /> : <Moon size={17} />}
            </button>

            {/* User Avatar */}
            {user && (
              <Link href="/profile">
                <Avatar className="h-9 w-9">
                  <Avatar.Image
                    referrerPolicy="no-referrer"
                    alt={user.name || "User"}
                    src={user.image || ""}
                  />

                  <Avatar.Fallback>
                    {user.name?.charAt(0)?.toUpperCase() || "U"}
                  </Avatar.Fallback>
                </Avatar>
              </Link>
            )}

            {/* Hamburger */}
            <button
              type="button"
              onClick={() =>
                setMobileMenuOpen(!mobileMenuOpen)
              }
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              aria-label="Toggle menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <X size={20} />
              ) : (
                <Menu size={20} />
              )}
            </button>
          </div>
        </div>

        {/* ================= MOBILE MENU ================= */}
        {mobileMenuOpen && (
          <div className="border-t border-slate-200 py-4 md:hidden dark:border-slate-800">

            <div className="flex flex-col gap-1">

              <Link
                href="/"
                onClick={closeMobileMenu}
                className="rounded-xl px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-blue-50 hover:text-blue-600 dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-blue-400"
              >
                Home
              </Link>

              <Link
                href="/tutors"
                onClick={closeMobileMenu}
                className="rounded-xl px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-blue-50 hover:text-blue-600 dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-blue-400"
              >
                Tutors
              </Link>

              {user && (
                <>
                  <Link
                    href="/add-tutor"
                    onClick={closeMobileMenu}
                    className="rounded-xl px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-blue-50 hover:text-blue-600 dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-blue-400"
                  >
                    Add Tutor
                  </Link>

                  <Link
                    href="/my-tutors"
                    onClick={closeMobileMenu}
                    className="rounded-xl px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-blue-50 hover:text-blue-600 dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-blue-400"
                  >
                    My Tutors
                  </Link>

                  <Link
                    href="/my-booked-sessions"
                    onClick={closeMobileMenu}
                    className="flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-blue-50 hover:text-blue-600 dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-blue-400"
                  >
                    <BookOpen size={17} />
                    My Sessions
                  </Link>

                  {/* Mobile Profile */}
                  <Link
                    href="/profile"
                    onClick={closeMobileMenu}
                    className="mt-2 flex items-center gap-3 rounded-xl border border-slate-200 px-4 py-3 dark:border-slate-800"
                  >
                    <Avatar className="h-9 w-9">
                      <Avatar.Image
                        referrerPolicy="no-referrer"
                        alt={user.name || "User"}
                        src={user.image || ""}
                      />

                      <Avatar.Fallback>
                        {user.name?.charAt(0)?.toUpperCase() || "U"}
                      </Avatar.Fallback>
                    </Avatar>

                    <div>
                      <p className="text-sm font-semibold text-slate-800 dark:text-white">
                        {user.name}
                      </p>

                      <p className="text-xs text-slate-400">
                        View Profile
                      </p>
                    </div>
                  </Link>

                  {/* Logout */}
                  <button
                    type="button"
                    onClick={handleSignOut}
                    className="mt-2 flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-left text-sm font-semibold text-white transition hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200"
                  >
                    <LogOut size={17} />
                    Logout
                  </button>
                </>
              )}

              {/* Mobile Logged Out */}
              {!user && (
                <div className="mt-2 grid grid-cols-2 gap-2">

                  <Link
                    href="/login"
                    onClick={closeMobileMenu}
                    className="flex items-center justify-center rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    Login
                  </Link>

                  <Link
                    href="/signup"
                    onClick={closeMobileMenu}
                    className="flex items-center justify-center rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                  >
                    Get Started
                  </Link>

                </div>
              )}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;