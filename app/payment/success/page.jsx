"use client";

import { useEffect, useState, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Download, CalendarCheck, Loader2 } from "lucide-react";
import { apiRequest } from "@/lib/api/client";
import { downloadConsultationInvoice } from "@/lib/utils/invoicePdf";
import { formatBDT } from "@/lib/utils";

function PaymentSuccessContent() {
  const searchParams = useSearchParams();
  const tranId = searchParams.get("tranId");
  const bookingRef = searchParams.get("bookingRef");

  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(Boolean(tranId));

  useEffect(() => {
    if (!tranId) return;
    apiRequest(`/api/payments/verify/${encodeURIComponent(tranId)}`, { auth: false })
      .then((res) => setDetails(res.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [tranId]);

  const payment = details?.payment;
  const appointment = details?.appointment;

  return (
    <div className="flex-1 flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-lg rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-8 text-center shadow-lg">
        <div className="w-16 h-16 rounded-2xl bg-[#F0FDFA] dark:bg-[#14B8A6]/15 text-[#0D9488] dark:text-[#14B8A6] flex items-center justify-center mx-auto mb-5">
          <CheckCircle2 className="w-9 h-9" strokeWidth={1.75} />
        </div>

        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
          Appointment Confirmed!
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          Your SSLCommerz payment has been verified and your consultation slot is now locked exclusively for you.
        </p>

        {loading ? (
          <div className="py-6 flex justify-center">
            <Loader2 className="w-5 h-5 animate-spin text-[#0D9488]" />
          </div>
        ) : (
          <div className="mt-6 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800 p-4 text-left space-y-2 text-xs sm:text-sm">
            <div className="flex justify-between">
              <span className="text-slate-500">Booking Ref</span>
              <strong className="text-slate-900 dark:text-white">
                {appointment?.bookingRef || bookingRef || "—"}
              </strong>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Transaction ID</span>
              <strong className="text-slate-900 dark:text-white">{tranId || "—"}</strong>
            </div>
            {appointment && (
              <>
                <div className="flex justify-between">
                  <span className="text-slate-500">Specialist</span>
                  <strong className="text-slate-900 dark:text-white">
                    {appointment.doctorName}
                  </strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Schedule</span>
                  <strong className="text-slate-900 dark:text-white">
                    {appointment.date} · {appointment.timeSlot}
                  </strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Amount Paid</span>
                  <strong className="text-[#0D9488]">
                    {formatBDT(payment?.amount || appointment.consultationFee)}
                  </strong>
                </div>
              </>
            )}
          </div>
        )}

        <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
          {(appointment || payment) && (
            <button
              type="button"
              onClick={() =>
                downloadConsultationInvoice({
                  ...(payment || {}),
                  ...(appointment || {}),
                  paymentStatus: "Paid",
                })
              }
              className="px-5 py-2.5 rounded-xl border border-[#0D9488] text-[#0D9488] dark:text-[#14B8A6] text-sm font-semibold inline-flex items-center justify-center gap-2 hover:bg-[#F0FDFA] dark:hover:bg-[#14B8A6]/10 cursor-pointer"
            >
              <Download className="w-4 h-4" /> Download PDF Invoice
            </button>
          )}
          <Link
            href="/dashboard/patient"
            className="px-5 py-2.5 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white text-sm font-semibold inline-flex items-center justify-center gap-2"
          >
            <CalendarCheck className="w-4 h-4" /> View My Appointments
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function PaymentSuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="flex-1 flex items-center justify-center py-20">
          <Loader2 className="w-7 h-7 animate-spin text-[#0D9488]" />
        </div>
      }
    >
      <PaymentSuccessContent />
    </Suspense>
  );
}
