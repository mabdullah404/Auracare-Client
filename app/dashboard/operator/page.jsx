"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Wallet,
  CalendarCheck,
  CheckCircle2,
  Star,
  AlertTriangle,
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

export default function OperatorAnalyticsPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiRequest("/api/analytics/operator")
      .then((res) => setData(res.data))
      .catch((err) => toast.error(err.message || "Failed to load analytics."))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="w-7 h-7 animate-spin text-[#0D9488]" />
      </div>
    );
  }

  const stats = data || {};
  const monthly = stats.monthlyAppointmentVolume || [];

  const kpis = [
    {
      label: "Total Revenue",
      value: formatBDT(stats.totalRevenue || 0),
      icon: Wallet,
    },
    {
      label: "Total Appointments",
      value: stats.totalAppointments || 0,
      icon: CalendarCheck,
    },
    {
      label: "Completed Consultations",
      value: stats.completedConsultations || 0,
      icon: CheckCircle2,
    },
    {
      label: "Avg Patient Rating",
      value: stats.averagePatientRating
        ? `${Number(stats.averagePatientRating).toFixed(1)} / 5`
        : "New",
      icon: Star,
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
          Analytics &amp; Earnings
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Real-time revenue, monthly consultation volume, and patient rating aggregation.
        </p>
      </div>

      {/* Verification Status Banner */}
      {stats.verificationStatus && stats.verificationStatus !== "APPROVED" && (
        <div className="rounded-2xl border border-amber-200 dark:border-amber-900/60 bg-amber-50 dark:bg-amber-950/30 p-4 flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div className="text-xs sm:text-sm text-amber-900 dark:text-amber-200">
            <strong>Verification Status: {stats.verificationStatus}.</strong>{" "}
            Your public specialist profile will go live as soon as an AuraCare Admin verifies your BMDC credentials.{" "}
            <Link href="/dashboard/operator/credentials" className="underline font-semibold">
              Update Credentials →
            </Link>
          </div>
        </div>
      )}

      {/* KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {kpis.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.label}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-5"
            >
              <div className="w-10 h-10 rounded-xl bg-[#F0FDFA] dark:bg-[#14B8A6]/15 text-[#0D9488] dark:text-[#14B8A6] flex items-center justify-center mb-3">
                <Icon className="w-5 h-5" strokeWidth={1.75} />
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">{item.label}</p>
              <p className="text-2xl font-extrabold text-slate-900 dark:text-white mt-0.5">
                {item.value}
              </p>
            </div>
          );
        })}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-5">
          <h2 className="text-sm font-bold text-slate-900 dark:text-white mb-4">
            Monthly Revenue Trend (BDT)
          </h2>
          {monthly.length === 0 ? (
            <p className="text-xs text-slate-500 py-14 text-center">
              No monthly revenue data yet.
            </p>
          ) : (
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={monthly}>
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
            Monthly Appointment Volume
          </h2>
          {monthly.length === 0 ? (
            <p className="text-xs text-slate-500 py-14 text-center">
              No monthly appointment volume yet.
            </p>
          ) : (
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={monthly}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" opacity={0.4} />
                  <XAxis dataKey="label" tick={{ fontSize: 11 }} />
                  <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Bar
                    dataKey="appointments"
                    fill="#14B8A6"
                    radius={[6, 6, 0, 0]}
                    name="Appointments"
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
