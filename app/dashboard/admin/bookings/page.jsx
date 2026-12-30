"use client";

import { useState, useEffect, useCallback } from "react";
import { Search } from "lucide-react";
import { toast } from "sonner";
import { apiRequest } from "@/lib/api/client";
import { TableSkeleton } from "@/components/Skeletons";
import { formatBDT } from "@/lib/utils";

export default function AdminBookingsPage() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");

  const loadBookings = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (status !== "all") params.set("status", status);
      if (search.trim()) params.set("search", search.trim());
      const res = await apiRequest(`/api/admin/bookings?${params.toString()}`);
      setBookings(res.data || []);
    } catch (err) {
      toast.error(err.message || "Failed to load bookings.");
    } finally {
      setLoading(false);
    }
  }, [status, search]);

  useEffect(() => {
    const t = setTimeout(loadBookings, 200);
    return () => clearTimeout(t);
  }, [loadBookings]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">All Bookings</h1>
        <p className="text-sm text-slate-500">
          Platform-wide clinical consultation schedule and booking status audit.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search booking ref, patient, or specialist..."
            className="w-full pl-10 pr-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] text-sm"
          />
        </div>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] text-sm"
        >
          <option value="all">All Statuses</option>
          <option value="Pending">Pending</option>
          <option value="Confirmed">Confirmed</option>
          <option value="In-Progress">In-Progress</option>
          <option value="Completed">Completed</option>
          <option value="Cancelled">Cancelled</option>
        </select>
      </div>

      {loading ? (
        <TableSkeleton rows={5} />
      ) : (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 dark:bg-slate-900/70 border-b border-slate-200 dark:border-slate-800 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-4 py-3.5">Booking Ref</th>
                  <th className="px-4 py-3.5">Patient</th>
                  <th className="px-4 py-3.5">Specialist</th>
                  <th className="px-4 py-3.5">Schedule</th>
                  <th className="px-4 py-3.5">Fee</th>
                  <th className="px-4 py-3.5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {bookings.map((b) => (
                  <tr key={b._id}>
                    <td className="px-4 py-3.5 font-mono text-xs font-semibold">{b.bookingRef}</td>
                    <td className="px-4 py-3.5 text-xs">
                      <p className="font-semibold text-slate-900 dark:text-white">{b.patientName}</p>
                      <p className="text-slate-500">{b.patientEmail}</p>
                    </td>
                    <td className="px-4 py-3.5 text-xs">
                      <p className="font-semibold text-slate-900 dark:text-white">{b.doctorName}</p>
                      <p className="text-slate-500">{b.department}</p>
                    </td>
                    <td className="px-4 py-3.5 text-xs text-slate-600 dark:text-slate-300">
                      {b.date} · {b.timeSlot}
                    </td>
                    <td className="px-4 py-3.5 font-bold text-xs">
                      {formatBDT(b.consultationFee)}
                    </td>
                    <td className="px-4 py-3.5">
                      <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#F0FDFA] text-[#0D9488] dark:bg-[#14B8A6]/15">
                        {b.status} ({b.paymentStatus})
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
