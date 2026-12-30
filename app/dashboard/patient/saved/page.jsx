"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { apiRequest } from "@/lib/api/client";
import { SpecialistCard } from "@/components/SpecialistCard";
import { CardSkeleton } from "@/components/Skeletons";

export default function PatientSavedSpecialistsPage() {
  const [specialists, setSpecialists] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadSaved = useCallback(async () => {
    setLoading(true);
    try {
      const res = await apiRequest("/api/wishlist");
      setSpecialists(res.data || []);
    } catch (err) {
      toast.error(err.message || "Failed to load saved specialists.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadSaved();
  }, [loadSaved]);

  const handleUnsave = async (doctorId) => {
    try {
      const res = await apiRequest(`/api/wishlist/toggle/${doctorId}`, {
        method: "POST",
      });
      toast.success(res.message);
      setSpecialists((prev) => prev.filter((s) => String(s._id) !== String(doctorId)));
    } catch (err) {
      toast.error(err.message || "Failed to remove specialist.");
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
          Saved Specialists
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Your bookmarked doctors for quick consultation booking.
        </p>
      </div>

      {loading ? (
        <CardSkeleton count={3} />
      ) : specialists.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-12 text-center">
          <p className="text-sm text-slate-500">You haven&apos;t saved any specialists yet.</p>
          <Link
            href="/specialists"
            className="mt-3 inline-block text-xs font-bold text-[#0D9488] hover:underline"
          >
            Browse Specialists →
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {specialists.map((spec) => (
            <SpecialistCard
              key={spec._id}
              specialist={spec}
              isSaved={true}
              onToggleSave={handleUnsave}
            />
          ))}
        </div>
      )}
    </div>
  );
}
