"use client";

import { useState, useEffect } from "react";
import { toast } from "sonner";
import { apiRequest } from "@/lib/api/client";
import { TableSkeleton } from "@/components/Skeletons";
import { formatBDT, formatDate } from "@/lib/utils";

export default function AdminTransactionsPage() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiRequest("/api/admin/transactions")
      .then((res) => setTransactions(res.data || []))
      .catch((err) => toast.error(err.message || "Failed to load transactions."))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
          Transaction Audit
        </h1>
        <p className="text-sm text-slate-500">
          Complete audit log of all SSLCommerz consultation payments processed on AuraCare.
        </p>
      </div>

      {loading ? (
        <TableSkeleton rows={5} />
      ) : (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 dark:bg-slate-900/70 border-b border-slate-200 dark:border-slate-800 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-4 py-3.5">Transaction ID</th>
                  <th className="px-4 py-3.5">Booking Ref</th>
                  <th className="px-4 py-3.5">Patient</th>
                  <th className="px-4 py-3.5">Specialist</th>
                  <th className="px-4 py-3.5">Amount</th>
                  <th className="px-4 py-3.5">Status</th>
                  <th className="px-4 py-3.5">Timestamp</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {transactions.map((t) => (
                  <tr key={t._id}>
                    <td className="px-4 py-3.5 font-mono text-xs font-semibold">
                      {t.transactionId}
                    </td>
                    <td className="px-4 py-3.5 text-xs text-slate-500">{t.bookingRef}</td>
                    <td className="px-4 py-3.5 text-xs font-medium">{t.patientName}</td>
                    <td className="px-4 py-3.5 text-xs font-medium">{t.doctorName}</td>
                    <td className="px-4 py-3.5 font-bold text-xs">{formatBDT(t.amount)}</td>
                    <td className="px-4 py-3.5">
                      <span
                        className={`text-[11px] font-bold px-2.5 py-1 rounded-full ${
                          t.paymentStatus === "Paid"
                            ? "bg-[#F0FDFA] text-[#0D9488] dark:bg-[#14B8A6]/15"
                            : "bg-slate-100 text-slate-600 dark:bg-slate-800"
                        }`}
                      >
                        {t.paymentStatus}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-xs text-slate-500">
                      {formatDate(t.timestamp)}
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
