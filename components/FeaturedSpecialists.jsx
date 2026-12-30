"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { toast } from "sonner";
import { useSession } from "@/lib/auth-client";
import { apiRequest } from "@/lib/api/client";
import { FadeIn } from "@/components/FadeIn";
import { SpecialistCard } from "@/components/SpecialistCard";

export function FeaturedSpecialists({ specialists = [] }) {
  const { data: session } = useSession();
  const [savedIds, setSavedIds] = useState([]);

  useEffect(() => {
    if (!session?.user) {
      setSavedIds([]);
      return;
    }
    apiRequest("/api/wishlist")
      .then((res) => setSavedIds(res.doctorIds || []))
      .catch(() => { });
  }, [session?.user]);

  const handleToggleSave = async (doctorId) => {
    if (!session?.user) {
      toast.info("Please sign in to save specialists to your wishlist.");
      return;
    }
    try {
      const res = await apiRequest(`/api/wishlist/toggle/${doctorId}`, {
        method: "POST",
      });
      setSavedIds((prev) =>
        res.saved ? [...prev, doctorId] : prev.filter((id) => id !== doctorId)
      );
      toast.success(res.message);
    } catch (err) {
      toast.error(err.message || "Could not update saved specialists.");
    }
  };

  return (
    <section className="bg-slate-50/70 dark:bg-[#111827]/40 border-y border-slate-200/70 dark:border-slate-800/70 py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#0D9488] dark:text-[#14B8A6]">
              Top-Rated Clinicians
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
              Featured Verified Specialists
            </h2>
          </div>
          <Link
            href="/specialists"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0D9488] dark:text-[#14B8A6] hover:underline"
          >
            View All Specialists
            <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
          </Link>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {specialists.map((spec, idx) => (
            <FadeIn key={spec._id} delay={idx * 0.05} className="h-full">
              <SpecialistCard
                specialist={spec}
                isSaved={savedIds.includes(String(spec._id))}
                onToggleSave={handleToggleSave}
              />
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
