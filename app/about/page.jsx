import Link from "next/link";
import {
  ShieldCheck,
  HeartPulse,
  Award,
  Building2,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

const ADVISORY_BOARD = [
  {
    name: "Prof. Dr. Shamsul Haque",
    role: "Chief Clinical Governance Advisor",
    credentials: "MBBS, FCPS (Medicine), FRCP (Edinburgh)",
    bio: "Oversees BMDC verification protocols, telehealth clinical safety guidelines, and digital prescription standards across AuraCare.",
  },
  {
    name: "Dr. Farzana Yasmin",
    role: "Director of Preventive Telehealth",
    credentials: "MBBS, MPH (Johns Hopkins)",
    bio: "Leads patient accessibility initiatives and bilingual AI health triage safety evaluation for urban and regional communities.",
  },
  {
    name: "Engr. Ashfaqur Rahman",
    role: "Head of Health-Tech Security",
    credentials: "MSc Software Engineering, CISSP",
    bio: "Architects encrypted session management, atomic double-booking protection, and PCI-compliant SSLCommerz payment workflows.",
  },
];

const STANDARDS = [
  "100% BMDC registration & medical license verification by AuraCare Admin team before public listing",
  "Atomic slot locking & double-booking collision prevention on every confirmed appointment",
  "Transparent upfront BDT consultation fees with instant downloadable PDF invoices",
  "Structured digital prescriptions with clear dosage schedules and follow-up dates",
];

export default function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-14 space-y-16">
      {/* Hero */}
      <div className="max-w-3xl space-y-4">
        <p className="text-xs font-bold uppercase tracking-wider text-[#0D9488] dark:text-[#14B8A6]">
          About AuraCare
        </p>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white leading-tight">
          Reimagining Specialist Healthcare Access with Clinical Trust
        </h1>
        <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed">
          AuraCare was built to eliminate opaque clinic queues, unverified listings, and fragmented medical records. We connect patients directly with verified medical specialists through real-time slot scheduling, intelligent AI symptom triage, and secure digital payments.
        </p>
      </div>

      {/* Mission & Vision Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-7">
          <div className="w-11 h-11 rounded-xl bg-[#F0FDFA] dark:bg-[#14B8A6]/15 text-[#0D9488] flex items-center justify-center mb-4">
            <HeartPulse className="w-5 h-5" strokeWidth={1.75} />
          </div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">Our Mission</h2>
          <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            Make timely, verified specialist consultations accessible to every household in Bangladesh—whether online from home or in-person at accredited partner clinics—backed by transparent pricing and structured clinical records.
          </p>
        </div>

        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-7">
          <div className="w-11 h-11 rounded-xl bg-[#F0FDFA] dark:bg-[#14B8A6]/15 text-[#0D9488] flex items-center justify-center mb-4">
            <ShieldCheck className="w-5 h-5" strokeWidth={1.75} />
          </div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">Our Vision</h2>
          <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            To become South Asia&apos;s most trusted digital clinical operating system—empowering doctors with real-time revenue and schedule analytics while guiding patients safely with responsible AI triage.
          </p>
        </div>
      </div>

      {/* Core Clinical Verification Standards */}
      <div className="rounded-3xl bg-[#F0FDFA] dark:bg-[#14B8A6]/10 border border-[#0D9488]/20 p-7 sm:p-10">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0D9488] dark:text-[#14B8A6] mb-2">
          <Award className="w-4 h-4" /> Clinical Governance
        </div>
        <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white mb-6">
          Core Clinical Verification Standards
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {STANDARDS.map((item) => (
            <div
              key={item}
              className="flex items-start gap-3 p-4 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200/80 dark:border-slate-800"
            >
              <CheckCircle2 className="w-5 h-5 text-[#0D9488] shrink-0 mt-0.5" strokeWidth={1.75} />
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{item}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Healthcare Advisory Board */}
      <section>
        <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white mb-6">
          Healthcare Advisory Team
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ADVISORY_BOARD.map((member) => (
            <div
              key={member.name}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-6"
            >
              <div className="w-11 h-11 rounded-xl bg-[#F0FDFA] dark:bg-[#14B8A6]/15 text-[#0D9488] font-bold flex items-center justify-center mb-4">
                {member.name.charAt(0)}
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">{member.name}</h3>
              <p className="text-xs font-semibold text-[#0D9488] dark:text-[#14B8A6] mt-0.5">
                {member.role}
              </p>
              <p className="text-[11px] text-slate-500 mt-1">{member.credentials}</p>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-3 leading-relaxed">
                {member.bio}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <div className="rounded-3xl bg-[#0D9488] text-white p-8 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-100 mb-1">
            <Building2 className="w-4 h-4" /> Partner With AuraCare
          </div>
          <h3 className="text-2xl font-extrabold">Ready to book a verified specialist?</h3>
          <p className="text-sm text-teal-100 mt-1">
            Explore live schedules or try our AI Health Assistant today.
          </p>
        </div>
        <Link
          href="/specialists"
          className="px-6 py-3 rounded-xl bg-white text-[#0D9488] font-bold text-sm inline-flex items-center gap-2 hover:bg-teal-50 transition-colors shrink-0"
        >
          Find Specialists <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
