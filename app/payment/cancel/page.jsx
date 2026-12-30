"use client";

import Link from "next/link";
import { AlertCircle } from "lucide-react";

export default function PaymentCancelPage() {
  return (
    <div className="flex-1 flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-md rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-8 text-center shadow-lg">
        <div className="w-16 h-16 rounded-2xl bg-amber-50 dark:bg-amber-950/30 text-amber-600 flex items-center justify-center mx-auto mb-5">
          <AlertCircle className="w-9 h-9" strokeWidth={1.75} />
        </div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
          Payment Cancelled
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          You cancelled the SSLCommerz checkout session. No funds were charged. You can complete payment later or cancel the pending booking in your dashboard.
        </p>
        <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/dashboard/patient"
            className="px-5 py-2.5 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white text-sm font-semibold"
          >
            Go to Patient Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}
