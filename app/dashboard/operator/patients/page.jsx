"use client";

import { useState, useEffect, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Search,
  FileText,
  Plus,
  Trash2,
  X,
  Loader2,
  Calendar,
} from "lucide-react";
import { toast } from "sonner";
import { apiRequest } from "@/lib/api/client";
import { TableSkeleton } from "@/components/Skeletons";

export default function OperatorPatientsQueuePage() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  // Prescription Modal State
  const [rxTarget, setRxTarget] = useState(null);
  const [diagnosis, setDiagnosis] = useState("");
  const [advice, setAdvice] = useState("");
  const [followUpDate, setFollowUpDate] = useState("");
  const [medications, setMedications] = useState([
    { name: "", dosage: "", frequency: "", duration: "" },
  ]);
  const [issuingRx, setIssuingRx] = useState(false);

  const loadQueue = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (statusFilter !== "all") params.set("status", statusFilter);
      if (search.trim()) params.set("search", search.trim());
      const res = await apiRequest(`/api/appointments/operator?${params.toString()}`);
      setAppointments(res.data || []);
    } catch (err) {
      toast.error(err.message || "Failed to load patient queue.");
    } finally {
      setLoading(false);
    }
  }, [statusFilter, search]);

  useEffect(() => {
    const t = setTimeout(loadQueue, 200);
    return () => clearTimeout(t);
  }, [loadQueue]);

  const updateApptField = async (id, payload) => {
    try {
      await apiRequest(`/api/appointments/${id}/status`, {
        method: "PATCH",
        body: payload,
      });
      toast.success("Appointment updated.");
      loadQueue();
    } catch (err) {
      toast.error(err.message || "Update failed.");
    }
  };

  const openPrescriptionModal = (appt) => {
    setRxTarget(appt);
    if (appt.prescription) {
      setDiagnosis(appt.prescription.diagnosis || "");
      setAdvice(appt.prescription.advice || "");
      setFollowUpDate(appt.prescription.followUpDate || "");
      setMedications(
        appt.prescription.medications?.length > 0
          ? appt.prescription.medications
          : [{ name: "", dosage: "", frequency: "", duration: "" }]
      );
    } else {
      setDiagnosis("");
      setAdvice("");
      setFollowUpDate("");
      setMedications([{ name: "", dosage: "", frequency: "", duration: "" }]);
    }
  };

  const handleIssuePrescription = async (e) => {
    e.preventDefault();
    if (!rxTarget) return;
    setIssuingRx(true);
    try {
      await apiRequest(`/api/appointments/${rxTarget._id}/prescription`, {
        method: "PATCH",
        body: { diagnosis, advice, followUpDate, medications },
      });
      toast.success("Digital prescription issued & consultation marked Completed!");
      setRxTarget(null);
      loadQueue();
    } catch (err) {
      toast.error(err.message || "Failed to issue prescription.");
    } finally {
      setIssuingRx(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
          My Patients Queue
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Inspect symptom logs, mark attendance, advance consultation progress, and issue digital prescriptions.
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search patient name, booking ref, or symptom..."
            className="w-full pl-10 pr-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] text-sm"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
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
        <TableSkeleton rows={4} />
      ) : appointments.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-12 text-center text-sm text-slate-500">
          No patient bookings match your current filter.
        </div>
      ) : (
        <div className="space-y-4">
          {appointments.map((appt) => (
            <div
              key={appt._id}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-5 space-y-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="font-mono font-semibold text-slate-400">
                      {appt.bookingRef}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#F0FDFA] dark:bg-[#14B8A6]/15 text-[#0D9488] dark:text-[#14B8A6] font-bold">
                      {appt.paymentStatus}
                    </span>
                  </div>
                  <h3 className="mt-1.5 text-base font-bold text-slate-900 dark:text-white">
                    {appt.patientName}
                  </h3>
                  <p className="text-xs text-slate-500">
                    {appt.patientEmail} · {appt.contactPhone}
                  </p>
                </div>

                <div className="text-xs text-slate-600 dark:text-slate-300 sm:text-right">
                  <p className="font-bold text-slate-900 dark:text-white inline-flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-[#0D9488]" />
                    {appt.date}
                  </p>
                  <p>{appt.timeSlot} ({appt.mode})</p>
                </div>
              </div>

              {/* Clinical Symptom Log */}
              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800 text-xs space-y-1.5">
                <p>
                  <strong className="text-slate-800 dark:text-slate-200">Symptoms: </strong>
                  <span className="text-slate-600 dark:text-slate-400">{appt.symptoms}</span>
                </p>
                {appt.medicalHistory && (
                  <p>
                    <strong className="text-slate-800 dark:text-slate-200">Medical History: </strong>
                    <span className="text-slate-600 dark:text-slate-400">{appt.medicalHistory}</span>
                  </p>
                )}
              </div>

              {/* Controls */}
              <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-2 text-xs">
                  <span className="text-slate-500 font-semibold">Progress:</span>
                  <select
                    value={appt.status}
                    onChange={(e) => updateApptField(appt._id, { status: e.target.value })}
                    className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs font-semibold"
                  >
                    <option value="Pending">Pending</option>
                    <option value="Confirmed">Confirmed</option>
                    <option value="In-Progress">In-Progress</option>
                    <option value="Completed">Completed</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </div>

                <div className="flex items-center gap-2 text-xs">
                  <span className="text-slate-500 font-semibold">Attendance:</span>
                  <select
                    value={appt.attendance || "Pending"}
                    onChange={(e) => updateApptField(appt._id, { attendance: e.target.value })}
                    className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs font-semibold"
                  >
                    <option value="Pending">Pending</option>
                    <option value="Attended">Attended</option>
                    <option value="No-Show">No-Show</option>
                  </select>
                </div>

                <button
                  type="button"
                  onClick={() => openPrescriptionModal(appt)}
                  className="ml-auto px-3.5 py-2 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <FileText className="w-3.5 h-3.5" />
                  {appt.prescription ? "Edit Digital Prescription" : "Issue Digital Prescription"}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Digital Prescription Modal */}
      <AnimatePresence>
        {rxTarget && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setRxTarget(null)}
              className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs"
            />
            <motion.form
              onSubmit={handleIssuePrescription}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="relative z-10 w-full max-w-2xl rounded-3xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 p-6 shadow-2xl space-y-4 max-h-[88vh] overflow-y-auto"
            >
              <button
                type="button"
                onClick={() => setRxTarget(null)}
                className="absolute right-4 top-4 p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div>
                <p className="text-xs font-bold uppercase text-[#0D9488]">
                  Digital Prescription &amp; Consultation Notes
                </p>
                <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                  Patient: {rxTarget.patientName} ({rxTarget.bookingRef})
                </h3>
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1">Clinical Diagnosis *</label>
                <input
                  type="text"
                  required
                  value={diagnosis}
                  onChange={(e) => setDiagnosis(e.target.value)}
                  placeholder="e.g. Stage 1 Essential Hypertension"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm"
                />
              </div>

              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold">Medications</label>
                  <button
                    type="button"
                    onClick={() =>
                      setMedications((m) => [
                        ...m,
                        { name: "", dosage: "", frequency: "", duration: "" },
                      ])
                    }
                    className="text-xs font-semibold text-[#0D9488] inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Medication
                  </button>
                </div>

                {medications.map((med, idx) => (
                  <div
                    key={idx}
                    className="grid grid-cols-1 sm:grid-cols-12 gap-2 p-3 rounded-xl border border-slate-200 dark:border-slate-800"
                  >
                    <input
                      type="text"
                      placeholder="Medication name"
                      value={med.name}
                      onChange={(e) => {
                        const next = [...medications];
                        next[idx].name = e.target.value;
                        setMedications(next);
                      }}
                      className="sm:col-span-4 px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs"
                    />
                    <input
                      type="text"
                      placeholder="Dosage (e.g. 50mg)"
                      value={med.dosage}
                      onChange={(e) => {
                        const next = [...medications];
                        next[idx].dosage = e.target.value;
                        setMedications(next);
                      }}
                      className="sm:col-span-3 px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs"
                    />
                    <input
                      type="text"
                      placeholder="Frequency (1+0+1)"
                      value={med.frequency}
                      onChange={(e) => {
                        const next = [...medications];
                        next[idx].frequency = e.target.value;
                        setMedications(next);
                      }}
                      className="sm:col-span-2 px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs"
                    />
                    <input
                      type="text"
                      placeholder="Duration"
                      value={med.duration}
                      onChange={(e) => {
                        const next = [...medications];
                        next[idx].duration = e.target.value;
                        setMedications(next);
                      }}
                      className="sm:col-span-2 px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setMedications((m) => m.filter((_, i) => i !== idx))
                      }
                      className="sm:col-span-1 flex items-center justify-center text-rose-500 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1">
                  Consultation Notes &amp; Clinical Advice
                </label>
                <textarea
                  rows={3}
                  value={advice}
                  onChange={(e) => setAdvice(e.target.value)}
                  placeholder="Dietary guidance, recommended lab investigations, precautions..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1">Follow-Up Date</label>
                <input
                  type="date"
                  value={followUpDate}
                  onChange={(e) => setFollowUpDate(e.target.value)}
                  className="px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setRxTarget(null)}
                  className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={issuingRx}
                  className="px-5 py-2 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
                >
                  {issuingRx && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  Issue Prescription &amp; Complete
                </button>
              </div>
            </motion.form>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
