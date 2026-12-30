import Link from "next/link";
import { ArrowRight, Building2, MapPin, ShieldCheck } from "lucide-react";
import { getApiUrl } from "@/lib/utils/apiUrl";
import { DepartmentIcon } from "@/components/DepartmentIcon";

export const dynamic = "force-dynamic";

const PARTNER_CLINICS = [
  {
    name: "United Heart & Vascular Center",
    city: "Gulshan, Dhaka",
    focus: "Cardiology & Vascular Diagnostics",
  },
  {
    name: "Evercare Neurosciences Institute",
    city: "Bashundhara, Dhaka",
    focus: "Neurology & Stroke Rehabilitation",
  },
  {
    name: "Square Child Care Pavilion",
    city: "Panthapath, Dhaka",
    focus: "Pediatrics & Neonatology",
  },
  {
    name: "Labaid Skin & Laser Clinic",
    city: "Dhanmondi, Dhaka",
    focus: "Clinical Dermatology",
  },
  {
    name: "Imperial Orthopedic Center",
    city: "Panchlaish, Chattogram",
    focus: "Orthopedics & Spine Care",
  },
  {
    name: "Ibn Sina Specialized Clinic",
    city: "Subhanighat, Sylhet",
    focus: "Internal Medicine & Diabetology",
  },
];

async function getDepartments() {
  try {
    const res = await fetch(`${getApiUrl()}/api/departments`, { cache: "no-store" });
    const data = await res.json();
    return Array.isArray(data?.data) ? data.data : [];
  } catch {
    return [];
  }
}

export default async function DepartmentsPage() {
  const departments = await getDepartments();

  return (
    <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      {/* Header */}
      <div className="max-w-2xl">
        <p className="text-xs font-bold uppercase tracking-wider text-[#0D9488] dark:text-[#14B8A6]">
          Clinical Directory
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mt-1">
          Clinics &amp; Medical Departments
        </h1>
        <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
          Explore all verified medical departments across AuraCare&apos;s partner hospitals and telehealth clinics. Select any specialty to view available specialists and consultation slots.
        </p>
      </div>

      {/* Departments Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {departments.map((dept) => (
          <Link
            key={dept._id || dept.name}
            href={`/specialists?department=${encodeURIComponent(dept.name)}`}
            className="group h-full flex flex-col rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-6 hover:border-[#0D9488] hover:shadow-md transition-all"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="w-12 h-12 rounded-2xl bg-[#F0FDFA] dark:bg-[#14B8A6]/15 text-[#0D9488] dark:text-[#14B8A6] flex items-center justify-center">
                <DepartmentIcon name={dept.icon} className="w-6 h-6" />
              </div>
              <span className="text-xs font-semibold px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                {dept.specialistCount ?? 0} Verified Doctors
              </span>
            </div>
            <h2 className="mt-5 text-lg font-bold text-slate-900 dark:text-white group-hover:text-[#0D9488] transition-colors">
              {dept.name}
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed flex-1">
              {dept.description}
            </p>
            <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 inline-flex items-center gap-1.5 text-xs font-bold text-[#0D9488] dark:text-[#14B8A6]">
              Browse {dept.name} Specialists
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
        ))}
      </div>

      {/* Affiliated Clinics */}
      <section>
        <div className="mb-8">
          <p className="text-xs font-bold uppercase tracking-wider text-[#0D9488] dark:text-[#14B8A6]">
            Trusted Network
          </p>
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1">
            Affiliated Partner Clinics &amp; Hospitals
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {PARTNER_CLINICS.map((clinic) => (
            <div
              key={clinic.name}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-5 flex flex-col gap-2"
            >
              <div className="flex items-center justify-between">
                <Building2 className="w-5 h-5 text-[#0D9488]" strokeWidth={1.75} />
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#0D9488]">
                  <ShieldCheck className="w-3.5 h-3.5" /> Partner Center
                </span>
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white mt-1">
                {clinic.name}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400">{clinic.focus}</p>
              <p className="text-xs text-slate-500 inline-flex items-center gap-1 mt-1">
                <MapPin className="w-3.5 h-3.5 text-[#0D9488]" /> {clinic.city}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
