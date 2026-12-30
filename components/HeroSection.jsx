"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  MapPin,
  ShieldCheck,
  Sparkles,
  BadgeCheck,
  ArrowRight,
  Stethoscope,
  Activity,
  Lock,
  Star,
  Video,
  CalendarCheck,
  Clock,
  CheckCircle2,
} from "lucide-react";

const POPULAR_DEPARTMENTS = [
  "Cardiology",
  "Neurology",
  "Pediatrics",
  "Dermatology",
  "Orthopedics",
  "General Medicine",
];

const PREVIEW_TABS = [
  { id: "doctors", label: "Live Doctors" },
  { id: "triage", label: "AI Triage" },
  { id: "metrics", label: "Live Metrics" },
];

export function HeroSection({ featuredPreview = [] }) {
  const router = useRouter();
  const [keyword, setKeyword] = useState("");
  const [location, setLocation] = useState("");
  const [activeTab, setActiveTab] = useState("doctors");
  const [quickSymptom, setQuickSymptom] = useState("");
  const [spotlightIndex, setSpotlightIndex] = useState(0);

  const previewDocs =
    featuredPreview.length > 0
      ? featuredPreview.slice(0, 4)
      : [
          {
            _id: "preview-1",
            name: "Dr. Farhan Ahmed",
            department: "Cardiology",
            specialty: "Senior Interventional Cardiologist",
            clinicAffiliation: "United Heart Center, Gulshan",
            consultationFee: 1800,
            rating: 4.9,
            experienceYears: 14,
            image:
              "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=500&auto=format&fit=crop&q=80",
          },
          {
            _id: "preview-2",
            name: "Dr. Tasnim Rahman",
            department: "Neurology",
            specialty: "Consultant Neurologist",
            clinicAffiliation: "Evercare Neurosciences, Dhaka",
            consultationFee: 2000,
            rating: 4.95,
            experienceYears: 11,
            image:
              "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=500&auto=format&fit=crop&q=80",
          },
          {
            _id: "preview-3",
            name: "Dr. Sabina Yasmin",
            department: "General Medicine",
            specialty: "Internal Medicine Consultant",
            clinicAffiliation: "Ibn Sina Clinic, Sylhet",
            consultationFee: 1000,
            rating: 4.92,
            experienceYears: 12,
            image:
              "https://images.unsplash.com/photo-1651008376811-b90baee60c1f?w=500&auto=format&fit=crop&q=80",
          },
        ];

  // Auto-cycle active spotlight specialist smoothly while on Live Doctors tab
  useEffect(() => {
    if (activeTab !== "doctors" || previewDocs.length <= 1) return;
    const interval = setInterval(() => {
      setSpotlightIndex((prev) => (prev + 1) % previewDocs.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [activeTab, previewDocs.length]);

  const activeDoc = previewDocs[spotlightIndex % previewDocs.length] || previewDocs[0];

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (keyword.trim()) params.set("search", keyword.trim());
    if (location.trim()) params.set("location", location.trim());
    router.push(`/specialists${params.toString() ? `?${params.toString()}` : ""}`);
  };

  const handleQuickTriage = (e) => {
    e.preventDefault();
    if (!quickSymptom.trim()) {
      router.push("/ai-assistant");
      return;
    }
    router.push(`/ai-assistant?q=${encodeURIComponent(quickSymptom.trim())}`);
  };

  return (
    <section className="relative overflow-hidden border-b border-slate-200/80 dark:border-slate-800/80 clinical-grid-bg">
      {/* Subtle breathing ambient teal aura */}
      <motion.div
        aria-hidden="true"
        animate={{ scale: [1, 1.08, 1], opacity: [0.55, 0.8, 0.55] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -top-24 right-1/4 w-[520px] h-[520px] rounded-full bg-[#0D9488]/15 dark:bg-[#14B8A6]/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -left-20 w-[380px] h-[380px] rounded-full bg-[#0D9488]/10 dark:bg-[#14B8A6]/10 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-18 lg:py-22">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Clinical Copy & Search */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-1.5 rounded-full bg-[#F0FDFA] dark:bg-[#14B8A6]/15 border border-[#0D9488]/25 text-[11px] sm:text-xs font-semibold text-[#0D9488] dark:text-[#14B8A6] shadow-xs max-w-full">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#0D9488] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#0D9488] dark:bg-[#14B8A6]" />
              </span>
              <ShieldCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" strokeWidth={1.75} />
              <span className="sm:hidden truncate">BMDC-Verified Telehealth Platform</span>
              <span className="hidden sm:inline">BMDC-Verified Telehealth &amp; Clinical Care Ecosystem</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-[3.3rem] font-extrabold text-slate-900 dark:text-white leading-[1.1] tracking-tight">
              Book Verified Medical Specialists with{" "}
              <span className="text-[#0D9488] dark:text-[#14B8A6]">
                Clinical Precision
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
              Explore live consultation slots, get instant AI-guided symptom triage, and confirm online or in-person appointments with transparent BDT fees and verified digital prescriptions.
            </p>

            {/* Compound Quick Search Form */}
            <form
              onSubmit={handleSearch}
              className="p-2 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-lg shadow-slate-900/5 flex flex-col sm:flex-row gap-2"
            >
              <div className="flex items-center gap-2.5 px-3.5 py-2.5 flex-1 rounded-xl bg-slate-50 dark:bg-slate-900/70">
                <Search className="w-4 h-4 text-[#0D9488] shrink-0" strokeWidth={1.75} />
                <input
                  type="text"
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                  placeholder="Specialty, symptom, or doctor name..."
                  className="w-full bg-transparent text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none"
                />
              </div>
              <div className="flex items-center gap-2.5 px-3.5 py-2.5 sm:w-44 rounded-xl bg-slate-50 dark:bg-slate-900/70">
                <MapPin className="w-4 h-4 text-[#0D9488] shrink-0" strokeWidth={1.75} />
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="City (e.g. Dhaka)"
                  className="w-full bg-transparent text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none"
                />
              </div>
              <motion.button
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="px-6 py-3 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white text-sm font-semibold transition-colors cursor-pointer shrink-0 shadow-sm"
              >
                Find Specialist
              </motion.button>
            </form>

            {/* Popular Department Quick Pills */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400 mr-1">
                Popular:
              </span>
              {POPULAR_DEPARTMENTS.map((dept) => (
                <Link
                  key={dept}
                  href={`/specialists?department=${encodeURIComponent(dept)}`}
                  className="px-3 py-1.5 rounded-full text-xs font-medium border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] text-slate-700 dark:text-slate-300 hover:border-[#0D9488] hover:text-[#0D9488] dark:hover:text-[#14B8A6] transition-colors"
                >
                  {dept}
                </Link>
              ))}
            </div>

            {/* Trust Badges Row */}
            <div className="flex flex-wrap items-center gap-5 pt-2 text-xs text-slate-600 dark:text-slate-400">
              <Link
                href="/ai-assistant"
                className="inline-flex items-center gap-1.5 font-semibold text-[#0D9488] dark:text-[#14B8A6] hover:underline"
              >
                <Sparkles className="w-4 h-4" strokeWidth={1.75} />
                Try AuraCare AI Health Assistant
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
              </Link>
              <span className="inline-flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-[#0D9488] dark:text-[#14B8A6]" strokeWidth={1.75} />
                Secured by SSLCommerz Sandbox
              </span>
            </div>
          </motion.div>

          {/* Right Column: Interactive Animated Clinical Telehealth Stage */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 relative py-3 sm:py-5"
          >
            {/* Ambient Teal Backlight Glow */}
            <motion.div
              aria-hidden="true"
              animate={{ scale: [0.96, 1.05, 0.96], opacity: [0.35, 0.55, 0.35] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
              className="pointer-events-none absolute -inset-3 rounded-[2rem] bg-gradient-to-tr from-[#0D9488]/30 via-[#14B8A6]/15 to-transparent blur-2xl"
            />

            {/* Floating Live Booking Confirmation Toast Chip (Desktop) */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
              className="hidden sm:flex items-center gap-2.5 absolute -top-6 right-4 z-20 px-3.5 py-2 rounded-2xl border border-[#0D9488]/30 bg-white/95 dark:bg-[#0F172A]/95 backdrop-blur-xl shadow-xl shadow-[#0D9488]/15"
            >
              <span className="w-7 h-7 rounded-xl bg-[#0D9488] text-white flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-4 h-4" strokeWidth={2} />
              </span>
              <div className="leading-tight">
                <p className="text-[11px] font-bold text-slate-900 dark:text-white">
                  Slot Confirmed
                </p>
                <p className="text-[10px] font-semibold text-[#0D9488] dark:text-[#14B8A6]">
                  Zero Double-Booking
                </p>
              </div>
            </motion.div>

            {/* Floating Live AI Voice Wave Chip (Desktop) */}
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 4.6, repeat: Infinity, ease: "easeInOut", delay: 0.7 }}
              className="hidden sm:flex items-center gap-2.5 absolute -bottom-3 -left-3 z-20 px-3.5 py-2 rounded-2xl border border-[#0D9488]/30 bg-white/95 dark:bg-[#0F172A]/95 backdrop-blur-xl shadow-xl shadow-[#0D9488]/15"
            >
              <div className="flex items-end gap-[3px] h-4 px-0.5">
                {[0.45, 1, 0.65, 0.9, 0.5].map((h, i) => (
                  <motion.span
                    key={i}
                    animate={{ scaleY: [0.3, h, 0.3] }}
                    transition={{
                      duration: 1.1,
                      repeat: Infinity,
                      delay: i * 0.14,
                      ease: "easeInOut",
                    }}
                    className="w-[3px] h-4 origin-bottom rounded-full bg-[#0D9488] dark:bg-[#14B8A6]"
                  />
                ))}
              </div>
              <div className="leading-tight">
                <p className="text-[11px] font-bold text-slate-900 dark:text-white">
                  AI Triage 24/7
                </p>
                <p className="text-[10px] text-slate-500 dark:text-slate-400">
                  EN &amp; বাংলা Live
                </p>
              </div>
            </motion.div>

            {/* Main Showcase Shell */}
            <div className="relative z-10 rounded-[26px] border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#111827] shadow-2xl shadow-[#0D9488]/12 overflow-hidden">
              {/* Rich Clinical Teal Animated Visual Banner */}
              <div className="relative bg-gradient-to-br from-[#0F766E] via-[#0D9488] to-[#0B6B63] text-white p-5 overflow-hidden">
                {/* Animated Rotating Sonar Rings Inside Banner */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-12 -top-12 w-52 h-52"
                >
                  <motion.div
                    animate={{ scale: [0.85, 1.25, 0.85], opacity: [0.22, 0.06, 0.22] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute inset-0 rounded-full border border-white/40"
                  />
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-4 rounded-full border border-dashed border-white/30"
                  />
                </div>

                {/* Top Status & Live ECG Waveform */}
                <div className="relative z-10 flex items-center justify-between gap-2 mb-4">
                  <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-white/15 backdrop-blur-xs text-[11px] font-semibold">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-80" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-white" />
                    </span>
                    Live Telehealth Network
                  </div>

                  {/* Glowing White ECG Heartbeat Monitor */}
                  <svg
                    viewBox="0 0 130 28"
                    className="w-28 h-6 text-white overflow-visible"
                    aria-hidden="true"
                  >
                    <path
                      d="M0 14 H28 L36 14 L42 3 L49 25 L56 7 L62 14 H90 L96 9 L102 19 L108 14 H130"
                      fill="none"
                      stroke="currentColor"
                      strokeOpacity="0.25"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <motion.path
                      d="M0 14 H28 L36 14 L42 3 L49 25 L56 7 L62 14 H90 L96 9 L102 19 L108 14 H130"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      initial={{ pathLength: 0.2, pathOffset: 0 }}
                      animate={{ pathLength: [0.18, 0.5, 0.18], pathOffset: [0, 0.85, 1] }}
                      transition={{ duration: 2.3, repeat: Infinity, ease: "easeInOut" }}
                    />
                  </svg>
                </div>

                {/* Auto-Cycling Active Specialist Spotlight */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeDoc._id}
                    initial={{ opacity: 0, x: 14 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -14 }}
                    transition={{ duration: 0.3 }}
                    className="relative z-10 flex items-center gap-3.5"
                  >
                    {/* Avatar with Expanding Clinical Aura Ring */}
                    <div className="relative shrink-0">
                      <motion.span
                        animate={{ scale: [1, 1.18, 1], opacity: [0.6, 0, 0.6] }}
                        transition={{ duration: 2.6, repeat: Infinity, ease: "easeOut" }}
                        className="absolute -inset-1 rounded-2xl border-2 border-white/60 pointer-events-none"
                      />
                      {activeDoc.image ? (
                        <img
                          src={activeDoc.image}
                          alt={activeDoc.name}
                          className="w-16 h-16 rounded-2xl object-cover border-2 border-white/80 shadow-md"
                        />
                      ) : (
                        <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center text-xl font-bold">
                          {activeDoc.name?.charAt(0)}
                        </div>
                      )}
                      <span className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-white text-[#0D9488] flex items-center justify-center shadow-xs">
                        <BadgeCheck className="w-3.5 h-3.5" strokeWidth={2.2} />
                      </span>
                    </div>

                    <div className="min-w-0 flex-1">
                      <span className="inline-block text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-white/20 text-white mb-1">
                        {activeDoc.department}
                      </span>
                      <h3 className="text-base sm:text-lg font-extrabold text-white leading-tight">
                        {activeDoc.name}
                      </h3>
                      <p className="text-xs text-teal-100 truncate mt-0.5">
                        {activeDoc.clinicAffiliation}
                      </p>
                      <div className="mt-1.5 flex items-center gap-3 text-xs text-white/95">
                        <span className="inline-flex items-center gap-1 font-bold">
                          <Star className="w-3.5 h-3.5 fill-white text-white" />
                          {activeDoc.rating || 4.9}
                        </span>
                        <span className="inline-flex items-center gap-1 text-teal-100">
                          <Video className="w-3.5 h-3.5" /> HD Video
                        </span>
                        <span className="font-extrabold">৳{activeDoc.consultationFee}</span>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* Interactive Specialist Selector Dots & Direct Book CTA */}
                <div className="relative z-10 mt-4 pt-3 border-t border-white/15 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-1.5">
                    {previewDocs.map((doc, idx) => (
                      <button
                        key={doc._id}
                        type="button"
                        onClick={() => setSpotlightIndex(idx)}
                        aria-label={`View ${doc.name}`}
                        className={`h-1.5 rounded-full transition-all cursor-pointer ${
                          idx === spotlightIndex % previewDocs.length
                            ? "w-6 bg-white"
                            : "w-1.5 bg-white/40 hover:bg-white/70"
                        }`}
                      />
                    ))}
                  </div>
                  <Link
                    href={
                      String(activeDoc._id).startsWith("preview-")
                        ? "/specialists"
                        : `/specialists/${activeDoc._id}`
                    }
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white text-[#0D9488] hover:bg-teal-50 text-xs font-bold transition-colors shadow-xs"
                  >
                    Book Instant Slot
                    <ArrowRight className="w-3.5 h-3.5" strokeWidth={2} />
                  </Link>
                </div>
              </div>

              {/* Lower Interactive Switcher Panel */}
              <div className="p-4 sm:p-5">
                <div className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-slate-100 dark:bg-slate-900 mb-4">
                  {PREVIEW_TABS.map((tab) => {
                    const isActive = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveTab(tab.id)}
                        className={`relative py-2 px-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer focus:outline-none ${
                          isActive
                            ? "text-[#0D9488] dark:text-[#14B8A6]"
                            : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="hero-ecosystem-tab"
                            transition={{ type: "spring", stiffness: 380, damping: 30 }}
                            className="absolute inset-0 rounded-lg bg-white dark:bg-[#1E293B] shadow-xs"
                          />
                        )}
                        <span className="relative z-10">{tab.label}</span>
                      </button>
                    );
                  })}
                </div>

                <AnimatePresence mode="wait">
                  {activeTab === "doctors" && (
                    <motion.div
                      key="doctors"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-3"
                    >
                      {/* Quick Live Slot Availability Pills */}
                      <div className="grid grid-cols-2 gap-2.5">
                        <div className="p-3 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/60">
                          <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#0D9488] dark:text-[#14B8A6]">
                            <Clock className="w-3.5 h-3.5" strokeWidth={1.75} />
                            Next Available
                          </div>
                          <p className="mt-1 text-xs font-bold text-slate-900 dark:text-white">
                            Today · 09:30 AM
                          </p>
                          <p className="text-[11px] text-slate-500">Online &amp; In-Person</p>
                        </div>

                        <div className="p-3 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/60">
                          <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#0D9488] dark:text-[#14B8A6]">
                            <CalendarCheck className="w-3.5 h-3.5" strokeWidth={1.75} />
                            Instant Rx &amp; PDF
                          </div>
                          <p className="mt-1 text-xs font-bold text-slate-900 dark:text-white">
                            Verified Digital Care
                          </p>
                          <p className="text-[11px] text-slate-500">SSLCommerz Secured</p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-3 rounded-xl bg-[#F0FDFA] dark:bg-[#14B8A6]/10 border border-[#0D9488]/20 px-3.5 py-2.5">
                        <div className="flex items-center gap-2">
                          <Stethoscope className="w-4 h-4 text-[#0D9488] dark:text-[#14B8A6] shrink-0" strokeWidth={1.75} />
                          <span className="text-xs font-medium text-slate-700 dark:text-slate-200">
                            Are you a licensed specialist?
                          </span>
                        </div>
                        <Link
                          href="/register?role=OPERATOR"
                          className="text-xs font-bold text-[#0D9488] dark:text-[#14B8A6] hover:underline shrink-0"
                        >
                          Join Now →
                        </Link>
                      </div>
                    </motion.div>
                  )}

                  {activeTab === "triage" && (
                    <motion.div
                      key="triage"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-3"
                    >
                      <form onSubmit={handleQuickTriage} className="space-y-2.5">
                        <textarea
                          rows={2}
                          value={quickSymptom}
                          onChange={(e) => setQuickSymptom(e.target.value)}
                          placeholder="Describe symptoms (EN / বাংলা)... e.g. Migraine with dizziness"
                          className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 p-3 text-xs sm:text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-[#0D9488]"
                        />
                        <button
                          type="submit"
                          className="w-full py-2.5 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                        >
                          <Sparkles className="w-4 h-4" />
                          Analyze with AuraCare AI
                        </button>
                      </form>
                    </motion.div>
                  )}

                  {activeTab === "metrics" && (
                    <motion.div
                      key="metrics"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.2 }}
                      className="grid grid-cols-2 gap-2.5"
                    >
                      {[
                        { label: "Consultations", value: "10,000+" },
                        { label: "Satisfaction", value: "98.4%" },
                        { label: "Verified Doctors", value: "500+" },
                        { label: "AI Response", value: "< 2 sec" },
                      ].map((m, i) => (
                        <motion.div
                          key={m.label}
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: i * 0.05 }}
                          className="p-3 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/60"
                        >
                          <div className="flex items-center justify-between">
                            <p className="text-lg font-extrabold text-slate-900 dark:text-white">
                              {m.value}
                            </p>
                            <Activity className="w-3.5 h-3.5 text-[#0D9488]" strokeWidth={1.75} />
                          </div>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400">
                            {m.label}
                          </p>
                        </motion.div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
