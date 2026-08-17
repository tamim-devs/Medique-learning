"use client";

import Link from "next/link";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useEffect, useState } from "react";

const slides = [
  {
    image: "/assets/tutor-banner-1.jpg",
    tag: "LEARN WITHOUT LIMITS",
    title: "Find the Right Tutor",
    highlight: "for Your Journey",
    description:
      "Connect with experienced tutors and discover a learning experience designed around your goals.",
  },
  {
    image: "/assets/tutor-banner-2.jpg",
    tag: "EXPERT GUIDANCE",
    title: "Learn From",
    highlight: "Experienced Tutors",
    description:
      "Explore qualified tutors across different subjects and find the perfect match for your learning needs.",
  },
  {
    image: "/assets/tutor-banner-3.jpg",
    tag: "SIMPLE & FLEXIBLE",
    title: "Book Your Next",
    highlight: "Learning Session",
    description:
      "Choose your preferred tutor, check available sessions, and book your class with just a few clicks.",
  },
];

const Banner = () => {
  const [current, setCurrent] = useState(0);

  // Auto slide
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  const previousSlide = () => {
    setCurrent(
      (prev) => (prev - 1 + slides.length) % slides.length
    );
  };

  const slide = slides[current];

  return (
    <section className="relative h-[650px] w-full overflow-hidden bg-white dark:bg-slate-950">
      
      {/* Background Image */}
      <div
        key={slide.image}
        className="absolute inset-0 bg-cover bg-center transition-all duration-700"
        style={{
          backgroundImage: `url(${slide.image})`,
        }}
      />

      {/* Light/Dark Overlay */}
      <div className="absolute inset-0 bg-black/45 dark:bg-black/65" />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/10 to-black/70" />

      {/* Content */}
      <div className="relative z-10 flex h-full items-center justify-center px-6 text-center text-white">
        <div className="mx-auto max-w-4xl">

          {/* Small Tag */}
          <div className="mb-6 flex justify-center">
            <span className="rounded-full border border-white/30 bg-white/10 px-5 py-2 text-xs font-semibold tracking-[0.25em] text-white backdrop-blur-md">
              {slide.tag}
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-5xl font-bold leading-[1.08] tracking-tight sm:text-6xl md:text-7xl lg:text-8xl">
            {slide.title}
            <br />
            <span className="text-blue-400">
              {slide.highlight}
            </span>
          </h1>

          {/* Description */}
          <p className="mx-auto mt-7 max-w-2xl text-base leading-7 text-white/80 sm:text-lg md:text-xl">
            {slide.description}
          </p>

          {/* CTA */}
          <div className="mt-9 flex justify-center">
            <Link
              href="/tutors"
              className="group flex items-center gap-2 rounded-xl bg-blue-600 px-7 py-3.5 font-semibold text-white shadow-xl shadow-blue-950/20 transition duration-300 hover:bg-blue-700"
            >
              Explore Tutors

              <ArrowRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>
      </div>

      {/* Previous Button */}
      <button
        onClick={previousSlide}
        aria-label="Previous slide"
        className="absolute left-5 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-black/20 text-white backdrop-blur-md transition hover:bg-white hover:text-slate-900"
      >
        <ChevronLeft size={22} />
      </button>

      {/* Next Button */}
      <button
        onClick={nextSlide}
        aria-label="Next slide"
        className="absolute right-5 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-black/20 text-white backdrop-blur-md transition hover:bg-white hover:text-slate-900"
      >
        <ChevronRight size={22} />
      </button>

      {/* Bottom Indicators */}
      <div className="absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 items-center gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            aria-label={`Go to slide ${index + 1}`}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              current === index
                ? "w-10 bg-blue-500"
                : "w-5 bg-white/50 hover:bg-white"
            }`}
          />
        ))}
      </div>

    
    </section>
  );
};

export default Banner;