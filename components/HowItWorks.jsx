"use client";

import { Search, CalendarClock, CreditCard, Video } from "lucide-react";
import { FadeIn } from "@/components/FadeIn";

const STEPS = [
  {
    step: "01",
    title: "Find Your Doctor",
    description:
      "Filter BMDC-verified specialists by department, city, fee range, or use our AI Health Assistant for instant triage.",
    icon: Search,
  },
  {
    step: "02",
    title: "Pick a Live Slot",
    description:
      "Inspect real-time online and in-person availability with built-in double-booking protection.",
    icon: CalendarClock,
  },
  {
    step: "03",
    title: "Instant Payment",
    description:
      "Confirm your consultation securely via SSLCommerz Sandbox and receive an instant downloadable PDF invoice.",
    icon: CreditCard,
  },
  {
    step: "04",
    title: "Get Consultation",
    description:
      "Attend your scheduled visit and receive verified digital prescriptions and clinical follow-up notes.",
    icon: Video,
  },
];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 scroll-mt-20"
    >
      <FadeIn className="text-center max-w-2xl mx-auto mb-12">
        <p className="text-xs font-bold uppercase tracking-wider text-[#0D9488] dark:text-[#14B8A6]">
          Seamless Care Journey
        </p>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
          How AuraCare Works
        </h2>
        <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-400">
          From symptom check to digital prescription in four transparent, structured clinical steps.
        </p>
      </FadeIn>

      <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div
          aria-hidden="true"
          className="hidden lg:block absolute top-11 left-12 right-12 h-px bg-gradient-to-r from-[#0D9488]/10 via-[#0D9488]/35 to-[#0D9488]/10 pointer-events-none"
        />
        {STEPS.map((item, idx) => {
          const Icon = item.icon;
          return (
            <FadeIn key={item.step} delay={idx * 0.08} className="h-full">
              <div className="h-full flex flex-col rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#111827] p-6 relative clinical-card hover:border-[#0D9488]/45 transition-colors">
                <div className="flex items-center justify-between mb-5">
                  <div className="w-11 h-11 rounded-xl bg-[#F0FDFA] dark:bg-[#14B8A6]/15 text-[#0D9488] dark:text-[#14B8A6] flex items-center justify-center">
                    <Icon className="w-5 h-5" strokeWidth={1.75} />
                  </div>
                  <span className="text-2xl font-extrabold text-slate-200 dark:text-slate-800 font-heading">
                    {item.step}
                  </span>
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed flex-1">
                  {item.description}
                </p>
              </div>
            </FadeIn>
          );
        })}
      </div>
    </section>
  );
}
