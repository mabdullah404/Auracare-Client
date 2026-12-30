"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  BadgeCheck,
  Star,
  MapPin,
  Building2,
  Bookmark,
  ArrowRight,
  Clock,
} from "lucide-react";
import { formatBDT } from "@/lib/utils";

export function SpecialistCard({
  specialist,
  isSaved = false,
  onToggleSave,
}) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ duration: 0.22 }}
      className="group h-full flex flex-col rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#111827] p-5 clinical-card hover:border-[#0D9488]/50 transition-all"
    >
      {/* Top Row: Avatar + Name + Wishlist */}
      <div className="flex items-start gap-3.5">
        <div className="relative shrink-0">
          {specialist.image ? (
            <img
              src={specialist.image}
              alt={specialist.name}
              className="w-16 h-16 rounded-2xl object-cover border border-slate-200 dark:border-slate-700"
            />
          ) : (
            <div className="w-16 h-16 rounded-2xl bg-[#F0FDFA] dark:bg-[#14B8A6]/15 text-[#0D9488] dark:text-[#14B8A6] flex items-center justify-center text-lg font-bold">
              {(specialist.name || "D").charAt(0)}
            </div>
          )}
          {specialist.isVerified && (
            <span
              title="BMDC Verified Specialist"
              className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-white dark:bg-[#111827] flex items-center justify-center shadow-xs"
            >
              <BadgeCheck
                className="w-4 h-4 text-[#0D9488] dark:text-[#14B8A6]"
                strokeWidth={2}
              />
            </span>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <div>
              <span className="inline-block text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#F0FDFA] dark:bg-[#14B8A6]/15 text-[#0D9488] dark:text-[#14B8A6] mb-1">
                {specialist.department}
              </span>
              <h3 className="text-base font-bold text-slate-900 dark:text-white leading-snug">
                {specialist.name}
              </h3>
            </div>

            {onToggleSave && (
              <motion.button
                whileTap={{ scale: 0.88 }}
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  onToggleSave(specialist._id);
                }}
                aria-label={isSaved ? "Remove from saved" : "Save specialist"}
                className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-500 hover:text-[#0D9488] hover:border-[#0D9488] transition-colors cursor-pointer shrink-0"
              >
                <Bookmark
                  className={`w-4 h-4 ${
                    isSaved
                      ? "fill-[#0D9488] text-[#0D9488] dark:fill-[#14B8A6] dark:text-[#14B8A6]"
                      : ""
                  }`}
                  strokeWidth={1.75}
                />
              </motion.button>
            )}
          </div>

          <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-1 mt-0.5">
            {specialist.specialty}
          </p>
        </div>
      </div>

      {/* Metadata */}
      <div className="mt-4 space-y-2 text-xs text-slate-600 dark:text-slate-400 flex-1">
        <div className="flex items-center gap-2">
          <Building2 className="w-3.5 h-3.5 text-[#0D9488] dark:text-[#14B8A6] shrink-0" strokeWidth={1.75} />
          <span className="line-clamp-1">{specialist.clinicAffiliation}</span>
        </div>
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-[#0D9488] dark:text-[#14B8A6] shrink-0" strokeWidth={1.75} />
            {specialist.city}
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-slate-400" strokeWidth={1.75} />
            {specialist.experienceYears || 5}+ yrs exp
          </span>
        </div>
        <div className="flex items-center justify-between gap-2 pt-1.5">
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-[#F0FDFA] dark:bg-[#14B8A6]/12 text-xs">
            <Star className="w-3.5 h-3.5 fill-[#0D9488] text-[#0D9488] dark:fill-[#14B8A6] dark:text-[#14B8A6]" strokeWidth={1.75} />
            <span className="font-bold text-slate-900 dark:text-white">
              {specialist.rating ? Number(specialist.rating).toFixed(1) : "New"}
            </span>
            <span className="text-slate-500 dark:text-slate-400">
              ({specialist.reviewCount || 0})
            </span>
          </span>
          {specialist.qualifications?.[0] && (
            <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 truncate max-w-[130px]">
              {specialist.qualifications.slice(0, 2).join(", ")}
            </span>
          )}
        </div>
      </div>

      {/* Footer CTA */}
      <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3">
        <div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">Consultation Fee</p>
          <p className="text-base font-bold text-slate-900 dark:text-white">
            {formatBDT(specialist.consultationFee)}
          </p>
        </div>
        <Link
          href={`/specialists/${specialist._id}`}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-[#0D9488] hover:bg-[#0F766E] text-white transition-colors"
        >
          View &amp; Book
          <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
        </Link>
      </div>
    </motion.div>
  );
}
