"use client";

import Link from "next/link";
import { XCircle, RefreshCw } from "lucide-react";

export default function PaymentFailPage() {
  return (
    <div className="flex-1 flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-md rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-8 text-center shadow-lg">
        <div className="w-16 h-16 rounded-2xl bg-rose-50 dark:bg-rose-950/40 text-rose-600 flex items-center justify-center mx-auto mb-5">
          <XCircle className="w-9 h-9" strokeWidth={1.75} />
        </div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
          Payment Failed
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          Your payment could not be completed. Your appointment remains pending — you can retry payment anytime from your Patient Dashboard.
        </p>
        <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/dashboard/patient"
            className="px-5 py-2.5 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white text-sm font-semibold inline-flex items-center justify-center gap-2"
          >
            <RefreshCw className="w-4 h-4" /> Retry from Dashboard
          </Link>
          <Link
            href="/specialists"
            className="px-5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-sm font-semibold"
          >
            Browse Specialists
          </Link>
        </div>
      </div>
    </div>
  );
}
