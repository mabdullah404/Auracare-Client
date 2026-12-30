"use client";

import { useState, useEffect } from "react";
import { Download } from "lucide-react";
import { toast } from "sonner";
import { apiRequest } from "@/lib/api/client";
import { downloadConsultationInvoice } from "@/lib/utils/invoicePdf";
import { TableSkeleton } from "@/components/Skeletons";
import { formatBDT, formatDate } from "@/lib/utils";

export default function PatientPaymentsPage() {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiRequest("/api/payments/my")
      .then((res) => setPayments(res.data || []))
      .catch((err) => toast.error(err.message || "Failed to load payment history."))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
          Payment History
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Review your SSLCommerz consultation transactions and download PDF receipts.
        </p>
      </div>

      {loading ? (
        <TableSkeleton rows={4} />
      ) : payments.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-12 text-center text-sm text-slate-500">
          No payment transactions recorded yet.
        </div>
      ) : (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 dark:bg-slate-900/70 border-b border-slate-200 dark:border-slate-800 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-4 py-3.5">Transaction ID</th>
                  <th className="px-4 py-3.5">Booking Ref</th>
                  <th className="px-4 py-3.5">Specialist</th>
                  <th className="px-4 py-3.5">Date</th>
                  <th className="px-4 py-3.5">Amount</th>
                  <th className="px-4 py-3.5">Status</th>
                  <th className="px-4 py-3.5 text-right">Receipt</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {payments.map((p) => (
                  <tr key={p._id} className="hover:bg-slate-50/50 dark:hover:bg-slate-900/30">
                    <td className="px-4 py-3.5 font-mono text-xs font-semibold text-slate-900 dark:text-white">
                      {p.transactionId}
                    </td>
                    <td className="px-4 py-3.5 text-xs text-slate-600 dark:text-slate-300">
                      {p.bookingRef}
                    </td>
                    <td className="px-4 py-3.5 text-xs font-medium text-slate-900 dark:text-white">
                      {p.doctorName}
                    </td>
                    <td className="px-4 py-3.5 text-xs text-slate-500">
                      {formatDate(p.timestamp)}
                    </td>
                    <td className="px-4 py-3.5 font-bold text-slate-900 dark:text-white">
                      {formatBDT(p.amount)}
                    </td>
                    <td className="px-4 py-3.5">
                      <span
                        className={`text-[11px] font-bold px-2.5 py-1 rounded-full ${
                          p.paymentStatus === "Paid"
                            ? "bg-[#F0FDFA] text-[#0D9488] dark:bg-[#14B8A6]/15 dark:text-[#14B8A6]"
                            : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                        }`}
                      >
                        {p.paymentStatus}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      <button
                        type="button"
                        onClick={() => downloadConsultationInvoice(p)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#0D9488] hover:underline cursor-pointer"
                      >
                        <Download className="w-3.5 h-3.5" /> PDF
                      </button>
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
