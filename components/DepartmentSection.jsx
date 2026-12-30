"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { FadeIn } from "@/components/FadeIn";
import { DepartmentIcon } from "@/components/DepartmentIcon";

export function DepartmentSection({ departments = [] }) {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
      <FadeIn className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#0D9488] dark:text-[#14B8A6]">
            Clinical Specialties
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
            Browse by Medical Department
          </h2>
        </div>
        <Link
          href="/departments"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0D9488] dark:text-[#14B8A6] hover:underline"
        >
          Explore All Departments
          <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
        </Link>
      </FadeIn>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {departments.map((dept, index) => (
          <FadeIn key={dept._id || dept.name} delay={index * 0.05}>
            <Link
              href={`/specialists?department=${encodeURIComponent(dept.name)}`}
              className="group h-full flex flex-col rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-5 hover:border-[#0D9488] hover:shadow-md transition-all"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="w-11 h-11 rounded-xl bg-[#F0FDFA] dark:bg-[#14B8A6]/15 text-[#0D9488] dark:text-[#14B8A6] flex items-center justify-center group-hover:scale-105 transition-transform">
                  <DepartmentIcon name={dept.icon} className="w-5 h-5" />
                </div>
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                  {dept.specialistCount ?? 0}{" "}
                  {(dept.specialistCount ?? 0) === 1 ? "Specialist" : "Specialists"}
                </span>
              </div>
              <h3 className="mt-4 text-base font-bold text-slate-900 dark:text-white group-hover:text-[#0D9488] dark:group-hover:text-[#14B8A6] transition-colors">
                {dept.name}
              </h3>
              <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400 leading-relaxed flex-1 line-clamp-2">
                {dept.description}
              </p>
              <motion.span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#0D9488] dark:text-[#14B8A6]">
                View Doctors
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" strokeWidth={1.75} />
              </motion.span>
            </Link>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
