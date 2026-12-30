"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Star,
  Quote,
  Users,
  ShieldCheck,
  HeartHandshake,
  Sparkles,
} from "lucide-react";
import { FadeIn } from "@/components/FadeIn";

const METRICS = [
  { label: "Consultations Completed", value: 10000, suffix: "+", icon: HeartHandshake },
  { label: "Patient Satisfaction", value: 98.4, suffix: "%", decimals: 1, icon: Star },
  { label: "Verified Specialists", value: 500, suffix: "+", icon: ShieldCheck },
  { label: "AI Health Triage", value: 24, suffix: "/7", icon: Sparkles },
];

const FALLBACK_REVIEWS = [
  {
    _id: "t1",
    patientName: "Arafat Karim",
    rating: 5,
    comment:
      "Dr. Farhan listened carefully to my blood pressure logs and explained every medication clearly. The digital prescription and PDF invoice were ready right after the call.",
  },
  {
    _id: "t2",
    patientName: "Samira Chowdhury",
    rating: 5,
    comment:
      "I used the AuraCare AI Assistant for my migraines and booked Dr. Tasnim the same day. Cleanest telehealth experience I have used in Dhaka.",
  },
  {
    _id: "t3",
    patientName: "Tariqul Islam",
    rating: 5,
    comment:
      "Booking a pediatric slot with Dr. Mahmudul took under two minutes with transparent BDT fees and zero waiting room stress.",
  },
];

function AnimatedCounter({ value, suffix = "", decimals = 0 }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 1200;
    const stepMs = 20;
    const totalSteps = duration / stepMs;
    const inc = value / totalSteps;

    const timer = setInterval(() => {
      start += inc;
      if (start >= value) {
        setDisplay(value);
        clearInterval(timer);
      } else {
        setDisplay(start);
      }
    }, stepMs);

    return () => clearInterval(timer);
  }, [value]);

  const formatted =
    decimals > 0 ? display.toFixed(decimals) : Math.round(display).toLocaleString();

  return (
    <span>
      {formatted}
      {suffix}
    </span>
  );
}

export function TrustMetrics({ testimonials = [] }) {
  const list = testimonials.length > 0 ? testimonials : FALLBACK_REVIEWS;
  const [index, setIndex] = useState(0);

  const prev = () => setIndex((i) => (i === 0 ? list.length - 1 : i - 1));
  const next = () => setIndex((i) => (i === list.length - 1 ? 0 : i + 1));
  const current = list[index] || list[0];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      {/* Metrics Banner */}
      <FadeIn>
        <div className="rounded-3xl bg-[#0D9488] dark:bg-[#0F766E] text-white p-8 sm:p-10 shadow-xl shadow-[#0D9488]/15">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {METRICS.map((m) => {
              const Icon = m.icon;
              return (
                <div key={m.label} className="space-y-1.5">
                  <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center mb-3">
                    <Icon className="w-5 h-5 text-white" strokeWidth={1.75} />
                  </div>
                  <p className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                    <AnimatedCounter
                      value={m.value}
                      suffix={m.suffix}
                      decimals={m.decimals || 0}
                    />
                  </p>
                  <p className="text-xs sm:text-sm text-teal-100">{m.label}</p>
                </div>
              );
            })}
          </div>
        </div>
      </FadeIn>

      {/* Patient Feedback Testimonial Slider */}
      <FadeIn delay={0.1} className="mt-14">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#0D9488] dark:text-[#14B8A6]">
              Verified Patient Voices
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
              Trusted by Patients Across Bangladesh
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous testimonial"
              className="w-10 h-10 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] flex items-center justify-center text-slate-700 dark:text-slate-200 hover:border-[#0D9488] hover:text-[#0D9488] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" strokeWidth={1.75} />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next testimonial"
              className="w-10 h-10 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] flex items-center justify-center text-slate-700 dark:text-slate-200 hover:border-[#0D9488] hover:text-[#0D9488] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" strokeWidth={1.75} />
            </button>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-6 sm:p-10 relative overflow-hidden">
          <Quote
            className="w-12 h-12 text-[#0D9488]/15 dark:text-[#14B8A6]/15 absolute top-6 right-6"
            strokeWidth={1.5}
          />
          <AnimatePresence mode="wait">
            <motion.div
              key={current._id || index}
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.25 }}
              className="max-w-3xl"
            >
              <div className="flex items-center gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < Math.round(current.rating || 5)
                        ? "fill-[#0D9488] text-[#0D9488] dark:fill-[#14B8A6] dark:text-[#14B8A6]"
                        : "text-slate-300 dark:text-slate-700"
                    }`}
                    strokeWidth={1.75}
                  />
                ))}
              </div>
              <p className="text-base sm:text-xl font-medium text-slate-800 dark:text-slate-100 leading-relaxed">
                &ldquo;{current.comment}&rdquo;
              </p>
              <div className="mt-6 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#F0FDFA] dark:bg-[#14B8A6]/15 text-[#0D9488] dark:text-[#14B8A6] flex items-center justify-center">
                  <Users className="w-5 h-5" strokeWidth={1.75} />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900 dark:text-white">
                    {current.patientName}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Verified AuraCare Patient
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </FadeIn>
    </section>
  );
}
