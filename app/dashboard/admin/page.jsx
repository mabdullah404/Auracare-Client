"use client";

import { useState, useEffect } from "react";
import {
  Wallet,
  Users,
  CalendarCheck,
  ShieldAlert,
  Loader2,
} from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import { toast } from "sonner";
import { apiRequest } from "@/lib/api/client";
import { formatBDT } from "@/lib/utils";

export default function AdminOverviewPage() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiRequest("/api/analytics/admin")
      .then((res) => setStats(res.data))
      .catch((err) => toast.error(err.message || "Failed to load admin analytics."))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="w-7 h-7 animate-spin text-[#0D9488]" />
      </div>
    );
  }

  const data = stats || {};
  const kpis = [
    {
      label: "Total Platform Revenue",
      value: formatBDT(data.totalPlatformRevenue || 0),
      icon: Wallet,
    },
    {
      label: "Registered Users",
      value: data.totalUsers || 0,
      icon: Users,
    },
    {
      label: "Active Appointments",
      value: data.activeAppointments || 0,
      icon: CalendarCheck,
    },
    {
      label: "Pending Doctor Verifications",
      value: data.pendingVerifications || 0,
      icon: ShieldAlert,
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
          Global Platform Overview
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          MongoDB aggregation insights across AuraCare revenue, users, bookings, and top specialties.
        </p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {kpis.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.label}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-5"
            >
              <div className="w-10 h-10 rounded-xl bg-[#F0FDFA] dark:bg-[#14B8A6]/15 text-[#0D9488] flex items-center justify-center mb-3">
                <Icon className="w-5 h-5" strokeWidth={1.75} />
              </div>
              <p className="text-xs text-slate-500">{item.label}</p>
              <p className="text-2xl font-extrabold text-slate-900 dark:text-white mt-0.5">
                {item.value}
              </p>
            </div>
          );
        })}
      </div>

      {/* Users by Role Pills */}
      {data.usersByRole?.length > 0 && (
        <div className="flex flex-wrap gap-3">
          {data.usersByRole.map((r) => (
            <div
              key={r.role}
              className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] text-xs font-semibold"
            >
              <span className="text-slate-500 mr-2">{r.role}:</span>
              <span className="text-[#0D9488] font-bold">{r.count}</span>
            </div>
          ))}
        </div>
      )}

      {/* Charts */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-5">
          <h2 className="text-sm font-bold text-slate-900 dark:text-white mb-4">
            Platform Revenue Trend (BDT)
          </h2>
          {!data.revenueTrend?.length ? (
            <p className="text-xs text-slate-500 py-14 text-center">No revenue records yet.</p>
          ) : (
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data.revenueTrend}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" opacity={0.4} />
                  <XAxis dataKey="label" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Bar dataKey="revenue" fill="#0D9488" radius={[6, 6, 0, 0]} name="Revenue (BDT)" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-5">
          <h2 className="text-sm font-bold text-slate-900 dark:text-white mb-4">
            Top Specialties by Bookings
          </h2>
          {!data.topSpecialties?.length ? (
            <p className="text-xs text-slate-500 py-14 text-center">No booking records yet.</p>
          ) : (
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data.topSpecialties}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" opacity={0.4} />
                  <XAxis dataKey="department" tick={{ fontSize: 11 }} />
                  <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Bar dataKey="bookings" fill="#14B8A6" radius={[6, 6, 0, 0]} name="Bookings" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
