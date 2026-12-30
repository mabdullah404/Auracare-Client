"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  Calendar,
  Clock,
  CreditCard,
  Download,
  FileText,
  Star,
  XCircle,
  X,
  Loader2,
  Stethoscope,
} from "lucide-react";
import { toast } from "sonner";
import { apiRequest } from "@/lib/api/client";
import { downloadConsultationInvoice } from "@/lib/utils/invoicePdf";
import { ConfirmModal } from "@/components/ConfirmModal";
import { TableSkeleton } from "@/components/Skeletons";
import { formatBDT } from "@/lib/utils";

const STATUS_STYLES = {
  Pending: "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-900/50",
  Confirmed: "bg-[#F0FDFA] text-[#0D9488] border-[#0D9488]/30 dark:bg-[#14B8A6]/15 dark:text-[#14B8A6]",
  "In-Progress": "bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-950/40 dark:text-sky-300",
  Completed: "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300",
  Cancelled: "bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/40 dark:text-rose-300",
};

export default function PatientAppointmentsPage() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState("all");

  const [cancelTarget, setCancelTarget] = useState(null);
  const [cancelling, setCancelling] = useState(false);
  const [payingId, setPayingId] = useState(null);

  const [rxModal, setRxModal] = useState(null);
  const [reviewModal, setReviewModal] = useState(null);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState("");
  const [submittingReview, setSubmittingReview] = useState(false);

  const loadAppointments = useCallback(async () => {
    setLoading(true);
    try {
      const res = await apiRequest("/api/appointments/my");
      setAppointments(res.data || []);
    } catch (err) {
      toast.error(err.message || "Failed to load appointments.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAppointments();
  }, [loadAppointments]);

  const filtered = appointments.filter((a) => {
    if (tab === "upcoming") return ["Pending", "Confirmed", "In-Progress"].includes(a.status);
    if (tab === "completed") return a.status === "Completed";
    if (tab === "cancelled") return a.status === "Cancelled";
    return true;
  });

  const handlePayNow = async (appt) => {
    setPayingId(appt._id);
    try {
      const res = await apiRequest("/api/payments/init", {
        method: "POST",
        body: { appointmentId: appt._id },
      });
      if (res.data?.gatewayPageUrl) {
        toast.success("Redirecting to SSLCommerz checkout...");
        window.location.href = res.data.gatewayPageUrl;
      }
    } catch (err) {
      toast.error(err.message || "Failed to start payment.");
      setPayingId(null);
    }
  };

  const handleConfirmCancel = async () => {
    if (!cancelTarget) return;
    setCancelling(true);
    try {
      await apiRequest(`/api/appointments/${cancelTarget._id}/cancel`, {
        method: "PATCH",
      });
      toast.success("Appointment cancelled and slot released.");
      setCancelTarget(null);
      loadAppointments();
    } catch (err) {
      toast.error(err.message || "Could not cancel appointment.");
    } finally {
      setCancelling(false);
    }
  };

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    if (!reviewModal) return;
    setSubmittingReview(true);
    try {
      await apiRequest("/api/reviews", {
        method: "POST",
        body: {
          appointmentId: reviewModal._id,
          doctorId: reviewModal.doctorId,
          rating: reviewRating,
          comment: reviewComment,
        },
      });
      toast.success("Thank you for reviewing your specialist!");
      setReviewModal(null);
      setReviewComment("");
      setReviewRating(5);
      loadAppointments();
    } catch (err) {
      toast.error(err.message || "Failed to submit review.");
    } finally {
      setSubmittingReview(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            My Appointments
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Track consultations, pay pending bookings, download PDF invoices, and view digital prescriptions.
          </p>
        </div>
        <Link
          href="/specialists"
          className="px-4 py-2.5 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white text-xs font-semibold inline-flex items-center gap-1.5 self-start"
        >
          <Stethoscope className="w-4 h-4" /> Book New Consultation
        </Link>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: "all", label: "All" },
          { id: "upcoming", label: "Upcoming" },
          { id: "completed", label: "Completed" },
          { id: "cancelled", label: "Cancelled" },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
              tab === t.id
                ? "bg-[#0D9488] text-white"
                : "border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] text-slate-600 dark:text-slate-300 hover:border-[#0D9488]"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* List */}
      {loading ? (
        <TableSkeleton rows={4} />
      ) : filtered.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-12 text-center">
          <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">
            No appointments found in this view.
          </p>
          <Link
            href="/specialists"
            className="mt-3 inline-block text-xs font-bold text-[#0D9488] hover:underline"
          >
            Explore Verified Specialists →
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((appt) => (
            <div
              key={appt._id}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-5 flex flex-col gap-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-mono font-semibold text-slate-400">
                      {appt.bookingRef}
                    </span>
                    <span
                      className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${
                        STATUS_STYLES[appt.status] || STATUS_STYLES.Pending
                      }`}
                    >
                      {appt.status}
                    </span>
                    <span
                      className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                        appt.paymentStatus === "Paid"
                          ? "bg-[#F0FDFA] text-[#0D9488] dark:bg-[#14B8A6]/15 dark:text-[#14B8A6]"
                          : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                      }`}
                    >
                      {appt.paymentStatus}
                    </span>
                  </div>
                  <h3 className="mt-2 text-base font-bold text-slate-900 dark:text-white">
                    {appt.doctorName}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {appt.department} · {appt.clinicAffiliation}
                  </p>
                </div>

                <div className="text-left sm:text-right">
                  <p className="text-base font-extrabold text-slate-900 dark:text-white">
                    {formatBDT(appt.consultationFee)}
                  </p>
                  <p className="text-xs text-slate-500 inline-flex items-center gap-1 mt-0.5">
                    <Calendar className="w-3.5 h-3.5 text-[#0D9488]" />
                    {appt.date}
                  </p>
                  <p className="text-xs text-slate-500 inline-flex items-center gap-1 ml-2 sm:ml-0 sm:block">
                    <Clock className="w-3.5 h-3.5 text-[#0D9488] inline mr-1" />
                    {appt.timeSlot} ({appt.mode})
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center gap-2">
                {appt.paymentStatus !== "Paid" && appt.status === "Pending" && (
                  <button
                    type="button"
                    disabled={payingId === appt._id}
                    onClick={() => handlePayNow(appt)}
                    className="px-3.5 py-2 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
                  >
                    {payingId === appt._id ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <CreditCard className="w-3.5 h-3.5" />
                    )}
                    Pay Now
                  </button>
                )}

                {appt.status === "Pending" && (
                  <button
                    type="button"
                    onClick={() => setCancelTarget(appt)}
                    className="px-3.5 py-2 rounded-xl border border-rose-200 dark:border-rose-900/50 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <XCircle className="w-3.5 h-3.5" /> Cancel Appointment
                  </button>
                )}

                {appt.prescription && (
                  <button
                    type="button"
                    onClick={() => setRxModal(appt)}
                    className="px-3.5 py-2 rounded-xl bg-[#F0FDFA] dark:bg-[#14B8A6]/15 text-[#0D9488] dark:text-[#14B8A6] border border-[#0D9488]/25 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <FileText className="w-3.5 h-3.5" /> View Digital Prescription
                  </button>
                )}

                {appt.status === "Completed" && !appt.hasReviewed && (
                  <button
                    type="button"
                    onClick={() => setReviewModal(appt)}
                    className="px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-[#0D9488] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Star className="w-3.5 h-3.5 text-[#0D9488]" /> Leave Review
                  </button>
                )}

                {appt.paymentStatus === "Paid" && (
                  <button
                    type="button"
                    onClick={() => downloadConsultationInvoice(appt)}
                    className="px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-[#0D9488] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5 text-[#0D9488]" /> Download PDF Invoice
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Cancel Confirmation Modal */}
      <ConfirmModal
        open={Boolean(cancelTarget)}
        title="Cancel Pending Appointment"
        description={`Are you sure you want to cancel booking ${cancelTarget?.bookingRef} with ${cancelTarget?.doctorName}? The time slot will be released immediately.`}
        confirmLabel="Yes, Cancel Appointment"
        loading={cancelling}
        onConfirm={handleConfirmCancel}
        onClose={() => setCancelTarget(null)}
      />

      {/* Digital Prescription Modal */}
      <AnimatePresence>
        {rxModal && rxModal.prescription && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setRxModal(null)}
              className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="relative z-10 w-full max-w-xl rounded-3xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 p-6 shadow-2xl max-h-[85vh] overflow-y-auto"
            >
              <button
                type="button"
                onClick={() => setRxModal(null)}
                className="absolute right-4 top-4 p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <p className="text-xs font-bold uppercase tracking-wider text-[#0D9488]">
                Verified Digital Prescription
              </p>
              <h3 className="text-lg font-extrabold text-slate-900 dark:text-white mt-1">
                {rxModal.prescription.issuedBy || rxModal.doctorName}
              </h3>
              <p className="text-xs text-slate-500">
                BMDC: {rxModal.prescription.bmdcNumber || rxModal.doctorBmdc} · Booking Ref: {rxModal.bookingRef}
              </p>

              <div className="mt-5 space-y-4">
                <div className="p-3.5 rounded-xl bg-[#F0FDFA] dark:bg-[#14B8A6]/10 border border-[#0D9488]/20">
                  <p className="text-[11px] font-bold uppercase text-[#0D9488]">Diagnosis</p>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white mt-0.5">
                    {rxModal.prescription.diagnosis}
                  </p>
                </div>

                {rxModal.prescription.medications?.length > 0 && (
                  <div>
                    <p className="text-xs font-bold uppercase text-slate-500 mb-2">
                      Prescribed Medications
                    </p>
                    <div className="space-y-2">
                      {rxModal.prescription.medications.map((med, i) => (
                        <div
                          key={i}
                          className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 text-xs"
                        >
                          <p className="font-bold text-slate-900 dark:text-white">{med.name}</p>
                          <p className="text-slate-600 dark:text-slate-400 mt-0.5">
                            {med.dosage} · {med.frequency} · {med.duration}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {rxModal.prescription.advice && (
                  <div>
                    <p className="text-xs font-bold uppercase text-slate-500 mb-1">
                      Clinical Advice &amp; Consultation Notes
                    </p>
                    <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                      {rxModal.prescription.advice}
                    </p>
                  </div>
                )}

                {rxModal.prescription.followUpDate && (
                  <p className="text-xs font-semibold text-[#0D9488]">
                    Recommended Follow-Up Date: {rxModal.prescription.followUpDate}
                  </p>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Leave Review Modal */}
      <AnimatePresence>
        {reviewModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setReviewModal(null)}
              className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs"
            />
            <motion.form
              onSubmit={handleSubmitReview}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="relative z-10 w-full max-w-md rounded-3xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 p-6 shadow-2xl space-y-4"
            >
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                Rate {reviewModal.doctorName}
              </h3>

              <div className="flex items-center gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setReviewRating(star)}
                    className="p-1 cursor-pointer"
                  >
                    <Star
                      className={`w-7 h-7 ${
                        star <= reviewRating
                          ? "fill-[#0D9488] text-[#0D9488]"
                          : "text-slate-300 dark:text-slate-700"
                      }`}
                    />
                  </button>
                ))}
              </div>

              <textarea
                rows={4}
                required
                value={reviewComment}
                onChange={(e) => setReviewComment(e.target.value)}
                placeholder="Share your consultation experience..."
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 p-3 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#0D9488]"
              />

              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setReviewModal(null)}
                  className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submittingReview}
                  className="px-4 py-2 rounded-xl bg-[#0D9488] text-white text-xs font-semibold cursor-pointer disabled:opacity-60"
                >
                  {submittingReview ? "Submitting..." : "Submit Review"}
                </button>
              </div>
            </motion.form>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
