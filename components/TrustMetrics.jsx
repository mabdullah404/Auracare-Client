"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Star,
  Quote,
  Users,
  ShieldCheck,
  HeartHandshake,
  Sparkles,
  Activity,
} from "lucide-react";
import { FadeIn } from "@/components/FadeIn";

const METRICS = [
  {
    label: "Consultations Completed",
    sub: "Online & In-Person",
    badge: "Verified",
    value: 10000,
    suffix: "+",
    fill: 0.92,
    icon: HeartHandshake,
  },
  {
    label: "Patient Satisfaction",
    sub: "Verified Post-Visit Ratings",
    badge: "4.9★ Avg",
    value: 98.4,
    suffix: "%",
    decimals: 1,
    fill: 0.98,
    icon: Star,
  },
  {
    label: "Verified Specialists",
    sub: "BMDC Licensed Clinicians",
    badge: "100% Checked",
    value: 500,
    suffix: "+",
    fill: 0.86,
    icon: ShieldCheck,
  },
  {
    label: "AI Health Triage",
    sub: "EN & বাংলা Instant Support",
    badge: "< 2s Reply",
    value: 24,
    suffix: "/7",
    fill: 1,
    icon: Sparkles,
  },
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

function AnimatedCounter({ value, suffix = "", decimals = 0, active = false }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!active) return;
    let rafId;
    const duration = 1400;
    const startTime = performance.now();

    const tick = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Smooth ease-out cubic curve
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(value * eased);
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplay(value);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [value, active]);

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
  const bannerRef = useRef(null);
  const isBannerInView = useInView(bannerRef, { once: true, amount: 0.25 });

  const prev = () => setIndex((i) => (i === 0 ? list.length - 1 : i - 1));
  const next = () => setIndex((i) => (i === list.length - 1 ? 0 : i + 1));
  const current = list[index] || list[0];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      {/* Upgraded Animated Glassmorphic Clinical Impact Banner */}
      <div
        ref={bannerRef}
        className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#0F766E] via-[#0D9488] to-[#065F46] text-white p-6 sm:p-9 lg:p-10 shadow-2xl shadow-[#0D9488]/20 border border-white/15"
      >
        {/* Subtle Clinical Dot-Grid Texture */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage: "radial-gradient(rgba(255,255,255,0.45) 1px, transparent 1px)",
            backgroundSize: "22px 22px",
          }}
        />

        {/* Breathing Ambient Clinical Glow Orbs */}
        <motion.div
          aria-hidden="true"
          animate={{ scale: [1, 1.18, 1], opacity: [0.18, 0.32, 0.18] }}
          transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -top-24 -right-20 w-80 h-80 rounded-full bg-teal-300/30 blur-3xl"
        />
        <motion.div
          aria-hidden="true"
          animate={{ scale: [1.1, 0.95, 1.1], opacity: [0.14, 0.28, 0.14] }}
          transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="pointer-events-none absolute -bottom-28 -left-20 w-72 h-72 rounded-full bg-emerald-200/20 blur-3xl"
        />

        {/* Top Live Clinical Impact Header Strip */}
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-7 pb-5 border-b border-white/15">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur-xs border border-white/20 text-[11px] font-bold uppercase tracking-wider text-white">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-80" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-white" />
              </span>
              Clinical Impact Metrics
            </span>
          </div>

          <div className="flex items-center gap-3 text-xs text-teal-100/95">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <Activity className="w-3.5 h-3.5 text-teal-200" strokeWidth={1.75} />
              Verified Real-Time Telehealth Standards
            </span>
          </div>
        </div>

        {/* 4 Interactive Glassmorphic Metric Cards */}
        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {METRICS.map((m, i) => {
            const Icon = m.icon;
            return (
              <motion.div
                key={m.label}
                initial={{ opacity: 0, y: 20 }}
                animate={isBannerInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.45,
                  delay: i * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -5 }}
                className="group relative rounded-2xl bg-white/[0.11] hover:bg-white/[0.16] backdrop-blur-md border border-white/15 hover:border-white/30 p-5 transition-colors flex flex-col justify-between overflow-hidden"
              >
                {/* Top Icon + Micro-Badge */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="w-11 h-11 rounded-xl bg-white/15 border border-white/20 flex items-center justify-center group-hover:scale-105 transition-transform">
                    <Icon className="w-5 h-5 text-white" strokeWidth={1.75} />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/12 text-teal-50 border border-white/15">
                    {m.badge}
                  </span>
                </div>

                {/* Animated Metric Number + Labels */}
                <div>
                  <p className="font-heading text-3xl sm:text-[2.1rem] font-extrabold tracking-tight text-white leading-none">
                    <AnimatedCounter
                      value={m.value}
                      suffix={m.suffix}
                      decimals={m.decimals || 0}
                      active={isBannerInView}
                    />
                  </p>
                  <p className="mt-2 text-sm font-semibold text-white/95">
                    {m.label}
                  </p>
                  <p className="mt-0.5 text-xs text-teal-100/80">{m.sub}</p>
                </div>

                {/* Animated Progress Accent Bar */}
                <div className="mt-4 h-1 w-full rounded-full bg-white/15 overflow-hidden">
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={isBannerInView ? { scaleX: m.fill } : { scaleX: 0 }}
                    transition={{ duration: 1.1, delay: 0.25 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full origin-left rounded-full bg-white/85"
                  />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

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
