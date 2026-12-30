"use client";

import { useState, useEffect, useCallback, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Search,
  SlidersHorizontal,
  X,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  Stethoscope,
  Loader2,
} from "lucide-react";
import { toast } from "sonner";
import { useSession } from "@/lib/auth-client";
import { apiRequest } from "@/lib/api/client";
import { SpecialistCard } from "@/components/SpecialistCard";
import { CardSkeleton } from "@/components/Skeletons";

const DEPARTMENTS = [
  "All",
  "Cardiology",
  "Neurology",
  "Pediatrics",
  "Dermatology",
  "Orthopedics",
  "General Medicine",
];

function SpecialistsCatalog() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { data: session } = useSession();

  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [department, setDepartment] = useState(searchParams.get("department") || "All");
  const [location, setLocation] = useState(searchParams.get("location") || "");
  const [minFee, setMinFee] = useState(searchParams.get("minFee") || "");
  const [maxFee, setMaxFee] = useState(searchParams.get("maxFee") || "");
  const [sort, setSort] = useState(searchParams.get("sort") || "rating_desc");
  const [page, setPage] = useState(Number(searchParams.get("page")) || 1);
  const limitParam = Math.min(24, Math.max(1, Number(searchParams.get("limit")) || 6));

  const [specialists, setSpecialists] = useState([]);
  const [meta, setMeta] = useState({ total: 0, page: 1, limit: 9, totalPages: 1 });
  const [loading, setLoading] = useState(true);
  const [savedIds, setSavedIds] = useState([]);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const fetchSpecialists = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (search.trim()) params.set("search", search.trim());
      if (department && department !== "All") params.set("department", department);
      if (location.trim()) params.set("location", location.trim());
      if (minFee) params.set("minFee", minFee);
      if (maxFee) params.set("maxFee", maxFee);
      if (sort) params.set("sort", sort);
      params.set("page", String(page));
      params.set("limit", String(limitParam));

      router.replace(`/specialists?${params.toString()}`, { scroll: false });

      const res = await apiRequest(`/api/specialists?${params.toString()}`, {
        auth: false,
      });
      setSpecialists(res.data || []);
      setMeta(res.meta || { total: 0, page: 1, limit: 9, totalPages: 1 });
    } catch (err) {
      toast.error(err.message || "Failed to load specialists.");
    } finally {
      setLoading(false);
    }
  }, [search, department, location, minFee, maxFee, sort, page, limitParam, router]);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchSpecialists();
    }, 220);
    return () => clearTimeout(timer);
  }, [fetchSpecialists]);

  useEffect(() => {
    if (!session?.user) {
      setSavedIds([]);
      return;
    }
    apiRequest("/api/wishlist")
      .then((res) => setSavedIds(res.doctorIds || []))
      .catch(() => {});
  }, [session?.user]);

  const handleToggleSave = async (doctorId) => {
    if (!session?.user) {
      toast.info("Please sign in to save specialists.");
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
      toast.error(err.message || "Failed to update saved list.");
    }
  };

  const resetFilters = () => {
    setSearch("");
    setDepartment("All");
    setLocation("");
    setMinFee("");
    setMaxFee("");
    setSort("rating_desc");
    setPage(1);
    setMobileFilterOpen(false);
  };

  const FilterFields = () => (
    <div className="space-y-4">
      <div>
        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
          Search Doctor / Clinic / Specialty
        </label>
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Name, clinic, or keyword..."
            className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#0D9488]"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
          Medical Department
        </label>
        <select
          value={department}
          onChange={(e) => {
            setDepartment(e.target.value);
            setPage(1);
          }}
          className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#0D9488]"
        >
          {DEPARTMENTS.map((dept) => (
            <option key={dept} value={dept}>
              {dept === "All" ? "All Departments" : dept}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
          City / Location
        </label>
        <input
          type="text"
          value={location}
          onChange={(e) => {
            setLocation(e.target.value);
            setPage(1);
          }}
          placeholder="Dhaka, Chattogram, Sylhet..."
          className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#0D9488]"
        />
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
            Min Fee (৳)
          </label>
          <input
            type="number"
            min={0}
            value={minFee}
            onChange={(e) => {
              setMinFee(e.target.value);
              setPage(1);
            }}
            placeholder="500"
            className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#0D9488]"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
            Max Fee (৳)
          </label>
          <input
            type="number"
            min={0}
            value={maxFee}
            onChange={(e) => {
              setMaxFee(e.target.value);
              setPage(1);
            }}
            placeholder="3000"
            className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#0D9488]"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
          Sort By
        </label>
        <select
          value={sort}
          onChange={(e) => {
            setSort(e.target.value);
            setPage(1);
          }}
          className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#0D9488]"
        >
          <option value="rating_desc">Top Rated</option>
          <option value="fee_asc">Fee: Low to High</option>
          <option value="fee_desc">Fee: High to Low</option>
          <option value="newest">Newest Specialists</option>
        </select>
      </div>

      <button
        type="button"
        onClick={resetFilters}
        className="w-full py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:border-[#0D9488] hover:text-[#0D9488] inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
      >
        <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.75} />
        Reset All Filters
      </button>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#0D9488] dark:text-[#14B8A6]">
            Verified Specialist Directory
          </p>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
            Find Your Medical Specialist
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Showing {specialists.length} of {meta.total} verified specialists
          </p>
        </div>

        <button
          type="button"
          onClick={() => setMobileFilterOpen(true)}
          className="lg:hidden inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] text-sm font-semibold text-slate-700 dark:text-slate-200 cursor-pointer self-start"
        >
          <SlidersHorizontal className="w-4 h-4 text-[#0D9488]" strokeWidth={1.75} />
          Filters &amp; Sort
        </button>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Desktop Filter Sidebar */}
        <aside className="hidden lg:block w-72 shrink-0">
          <div className="sticky top-24 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-5">
            <h2 className="text-sm font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-[#0D9488]" strokeWidth={1.75} />
              Filter Specialists
            </h2>
            <FilterFields />
          </div>
        </aside>

        {/* Mobile Filter Drawer */}
        <AnimatePresence>
          {mobileFilterOpen && (
            <div className="fixed inset-0 z-50 lg:hidden flex justify-end">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setMobileFilterOpen(false)}
                className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs"
              />
              <motion.div
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{ type: "spring", stiffness: 320, damping: 32 }}
                className="relative z-10 w-80 max-w-[90vw] bg-white dark:bg-[#111827] h-full p-5 overflow-y-auto shadow-2xl"
              >
                <div className="flex items-center justify-between mb-5">
                  <h2 className="text-base font-bold text-slate-900 dark:text-white">
                    Filter Specialists
                  </h2>
                  <button
                    type="button"
                    onClick={() => setMobileFilterOpen(false)}
                    className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <FilterFields />
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* Results Grid */}
        <div className="flex-1 min-w-0">
          {loading ? (
            <CardSkeleton count={6} />
          ) : specialists.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-12 text-center">
              <Stethoscope className="w-10 h-10 text-slate-300 dark:text-slate-700 mx-auto mb-3" />
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                No matching specialists found
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                Try broadening your fee range, clearing the city filter, or choosing another department.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-4 px-4 py-2 rounded-xl bg-[#0D9488] text-white text-xs font-semibold cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 gap-5">
                {specialists.map((spec) => (
                  <SpecialistCard
                    key={spec._id}
                    specialist={spec}
                    isSaved={savedIds.includes(String(spec._id))}
                    onToggleSave={handleToggleSave}
                  />
                ))}
              </div>

              {/* Server-Side Numbered Pagination */}
              {meta.totalPages > 1 && (
                <div className="mt-10 flex items-center justify-center gap-2">
                  <button
                    type="button"
                    disabled={page <= 1}
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 disabled:opacity-40 hover:border-[#0D9488] cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  {Array.from({ length: meta.totalPages }).map((_, idx) => {
                    const pNum = idx + 1;
                    return (
                      <button
                        key={pNum}
                        type="button"
                        onClick={() => setPage(pNum)}
                        className={`w-9 h-9 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                          page === pNum
                            ? "bg-[#0D9488] text-white"
                            : "border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-[#0D9488]"
                        }`}
                      >
                        {pNum}
                      </button>
                    );
                  })}
                  <button
                    type="button"
                    disabled={page >= meta.totalPages}
                    onClick={() => setPage((p) => Math.min(meta.totalPages, p + 1))}
                    className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 disabled:opacity-40 hover:border-[#0D9488] cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default function SpecialistsPage() {
  return (
    <Suspense
      fallback={
        <div className="flex-1 flex items-center justify-center py-24">
          <Loader2 className="w-7 h-7 animate-spin text-[#0D9488]" />
        </div>
      }
    >
      <SpecialistsCatalog />
    </Suspense>
  );
}
