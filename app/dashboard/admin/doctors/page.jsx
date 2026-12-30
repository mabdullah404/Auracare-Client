"use client";

import { useState, useEffect, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BadgeCheck, Eye, Check, X as XIcon, ShieldOff } from "lucide-react";
import { toast } from "sonner";
import { apiRequest } from "@/lib/api/client";
import { ConfirmModal } from "@/components/ConfirmModal";
import { TableSkeleton } from "@/components/Skeletons";

export default function AdminDoctorsPage() {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState("all");
  const [certPreview, setCertPreview] = useState(null);
  const [suspendTarget, setSuspendTarget] = useState(null);

  const loadDoctors = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (statusFilter !== "all") params.set("status", statusFilter);
      const res = await apiRequest(`/api/admin/doctors?${params.toString()}`);
      setDoctors(res.data || []);
    } catch (err) {
      toast.error(err.message || "Failed to load specialists.");
    } finally {
      setLoading(false);
    }
  }, [statusFilter]);

  useEffect(() => {
    loadDoctors();
  }, [loadDoctors]);

  const updateDoctor = async (id, payload, successMsg) => {
    try {
      await apiRequest(`/api/admin/doctors/${id}/verify`, {
        method: "PATCH",
        body: payload,
      });
      toast.success(successMsg);
      loadDoctors();
    } catch (err) {
      toast.error(err.message || "Action failed.");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            Doctor Verification &amp; Management
          </h1>
          <p className="text-sm text-slate-500">
            Inspect BMDC numbers and medical license certificates before approving specialists.
          </p>
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] text-sm self-start"
        >
          <option value="all">All Applications</option>
          <option value="PENDING">Pending Verification</option>
          <option value="APPROVED">Approved</option>
          <option value="REJECTED">Rejected</option>
        </select>
      </div>

      {loading ? (
        <TableSkeleton rows={5} />
      ) : (
        <div className="space-y-4">
          {doctors.map((doc) => (
            <div
              key={doc._id}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-5 flex flex-col gap-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                      {doc.name}
                      {doc.isVerified && <BadgeCheck className="w-4 h-4 text-[#0D9488]" />}
                    </h3>
                    <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                      {doc.verificationStatus}
                    </span>
                    {doc.isSuspended && (
                      <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-700">
                        Suspended
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-500 mt-1">
                    {doc.department} · {doc.specialty} · BMDC: <strong>{doc.bmdcNumber || "N/A"}</strong>
                  </p>
                  <p className="text-xs text-slate-500">
                    {doc.clinicAffiliation}, {doc.city} · {doc.email}
                  </p>
                </div>

                {doc.licenseCertificateUrl && (
                  <button
                    type="button"
                    onClick={() => setCertPreview(doc)}
                    className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-[#0D9488] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer self-start"
                  >
                    <Eye className="w-3.5 h-3.5 text-[#0D9488]" /> Inspect License
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
                {doc.verificationStatus !== "APPROVED" && (
                  <button
                    type="button"
                    onClick={() =>
                      updateDoctor(
                        doc._id,
                        { verificationStatus: "APPROVED", isVerified: true },
                        `${doc.name} approved and verified!`
                      )
                    }
                    className="px-3.5 py-1.5 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Check className="w-3.5 h-3.5" /> Approve
                  </button>
                )}

                {doc.verificationStatus !== "REJECTED" && (
                  <button
                    type="button"
                    onClick={() =>
                      updateDoctor(
                        doc._id,
                        { verificationStatus: "REJECTED", isVerified: false },
                        `${doc.name} marked as Rejected.`
                      )
                    }
                    className="px-3.5 py-1.5 rounded-xl border border-rose-200 text-rose-600 text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
                  >
                    <XIcon className="w-3.5 h-3.5" /> Reject
                  </button>
                )}

                <button
                  type="button"
                  onClick={() =>
                    updateDoctor(
                      doc._id,
                      { isVerified: !doc.isVerified },
                      doc.isVerified ? "Verified badge removed." : "Verified badge enabled."
                    )
                  }
                  className="px-3.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold cursor-pointer"
                >
                  {doc.isVerified ? "Remove Verified Badge" : "Grant Verified Badge"}
                </button>

                <button
                  type="button"
                  onClick={() => setSuspendTarget(doc)}
                  className="ml-auto px-3.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
                >
                  <ShieldOff className="w-3.5 h-3.5" />
                  {doc.isSuspended ? "Reactivate" : "Suspend"}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* License Certificate Preview Modal */}
      <AnimatePresence>
        {certPreview && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setCertPreview(null)}
              className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="relative z-10 max-w-2xl w-full rounded-3xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    Medical License — {certPreview.name}
                  </h3>
                  <p className="text-xs text-slate-500">BMDC: {certPreview.bmdcNumber}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setCertPreview(null)}
                  className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                >
                  <XIcon className="w-4 h-4" />
                </button>
              </div>
              <img
                src={certPreview.licenseCertificateUrl}
                alt="Medical License Certificate"
                className="w-full max-h-[65vh] object-contain rounded-2xl border border-slate-200 dark:border-slate-800"
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <ConfirmModal
        open={Boolean(suspendTarget)}
        title={suspendTarget?.isSuspended ? "Reactivate Specialist" : "Suspend Specialist"}
        description={`Are you sure you want to ${
          suspendTarget?.isSuspended ? "reactivate" : "suspend"
        } ${suspendTarget?.name}'s public specialist listing?`}
        confirmLabel={suspendTarget?.isSuspended ? "Reactivate" : "Suspend Doctor"}
        onConfirm={async () => {
          await updateDoctor(
            suspendTarget._id,
            { isSuspended: !suspendTarget.isSuspended },
            suspendTarget.isSuspended ? "Doctor reactivated." : "Doctor suspended."
          );
          setSuspendTarget(null);
        }}
        onClose={() => setSuspendTarget(null)}
      />
    </div>
  );
}
