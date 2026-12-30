"use client";

import { useState, useEffect, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Plus,
  Calendar,
  Clock,
  Pencil,
  Trash2,
  Video,
  Hospital,
  X,
  Loader2,
} from "lucide-react";
import { toast } from "sonner";
import { apiRequest } from "@/lib/api/client";
import { ConfirmModal } from "@/components/ConfirmModal";
import { TableSkeleton } from "@/components/Skeletons";
import { formatBDT } from "@/lib/utils";

const EMPTY_FORM = {
  date: new Date(Date.now() + 86400000).toISOString().split("T")[0],
  startTime: "10:00",
  endTime: "10:30",
  consultationFee: "1500",
  mode: "Online",
};

export default function OperatorSlotsPage() {
  const [slots, setSlots] = useState([]);
  const [loading, setLoading] = useState(true);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingSlot, setEditingSlot] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);

  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const loadSlots = useCallback(async () => {
    setLoading(true);
    try {
      const res = await apiRequest("/api/slots/my");
      setSlots(res.data || []);
    } catch (err) {
      toast.error(err.message || "Failed to load consultation slots.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadSlots();
  }, [loadSlots]);

  const openCreate = () => {
    setEditingSlot(null);
    setForm(EMPTY_FORM);
    setModalOpen(true);
  };

  const openEdit = (slot) => {
    setEditingSlot(slot);
    setForm({
      date: slot.date,
      startTime: slot.startTime,
      endTime: slot.endTime,
      consultationFee: String(slot.consultationFee),
      mode: slot.mode || "Online",
    });
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editingSlot) {
        await apiRequest(`/api/slots/${editingSlot._id}`, {
          method: "PATCH",
          body: {
            ...form,
            consultationFee: Number(form.consultationFee),
          },
        });
        toast.success("Consultation slot updated.");
      } else {
        await apiRequest("/api/slots", {
          method: "POST",
          body: {
            ...form,
            consultationFee: Number(form.consultationFee),
          },
        });
        toast.success("New consultation slot published!");
      }
      setModalOpen(false);
      loadSlots();
    } catch (err) {
      toast.error(err.message || "Failed to save slot.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await apiRequest(`/api/slots/${deleteTarget._id}`, { method: "DELETE" });
      toast.success("Slot removed successfully.");
      setDeleteTarget(null);
      loadSlots();
    } catch (err) {
      toast.error(err.message || "Failed to delete slot.");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            Schedule &amp; Time Slots
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Publish consultation availability. Overlapping time windows are automatically blocked.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="px-4 py-2.5 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer self-start"
        >
          <Plus className="w-4 h-4" /> Create Time Slot
        </button>
      </div>

      {loading ? (
        <TableSkeleton rows={5} />
      ) : slots.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-12 text-center text-sm text-slate-500">
          No consultation slots created yet. Click &ldquo;Create Time Slot&rdquo; to publish your availability.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {slots.map((slot) => (
            <div
              key={slot._id}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-5 flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-900 dark:text-white">
                    <Calendar className="w-3.5 h-3.5 text-[#0D9488]" />
                    {slot.date}
                  </span>
                  <span
                    className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                      slot.isBooked
                        ? "bg-slate-100 dark:bg-slate-800 text-slate-500"
                        : "bg-[#F0FDFA] dark:bg-[#14B8A6]/15 text-[#0D9488] dark:text-[#14B8A6]"
                    }`}
                  >
                    {slot.isBooked ? "Booked" : "Available"}
                  </span>
                </div>
                <p className="mt-2 text-base font-extrabold text-slate-900 dark:text-white inline-flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-[#0D9488]" />
                  {slot.startTime} – {slot.endTime}
                </p>
                <div className="mt-2 flex items-center justify-between text-xs text-slate-500">
                  <span className="inline-flex items-center gap-1">
                    {slot.mode === "Online" ? (
                      <Video className="w-3.5 h-3.5 text-[#0D9488]" />
                    ) : (
                      <Hospital className="w-3.5 h-3.5 text-[#0D9488]" />
                    )}
                    {slot.mode}
                  </span>
                  <strong className="text-slate-900 dark:text-white">
                    {formatBDT(slot.consultationFee)}
                  </strong>
                </div>
              </div>

              {!slot.isBooked && (
                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => openEdit(slot)}
                    className="flex-1 py-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-[#0D9488] text-xs font-semibold text-slate-700 dark:text-slate-200 inline-flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <Pencil className="w-3.5 h-3.5" /> Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeleteTarget(slot)}
                    className="flex-1 py-2 rounded-xl border border-rose-200 dark:border-rose-900/50 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 text-xs font-semibold inline-flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Delete
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Create / Edit Modal */}
      <AnimatePresence>
        {modalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setModalOpen(false)}
              className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs"
            />
            <motion.form
              onSubmit={handleSave}
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="relative z-10 w-full max-w-md rounded-3xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 p-6 shadow-2xl space-y-4"
            >
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="absolute right-4 top-4 p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                {editingSlot ? "Edit Consultation Slot" : "Create Consultation Slot"}
              </h3>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Date *
                </label>
                <input
                  type="date"
                  required
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Start Time *
                  </label>
                  <input
                    type="time"
                    required
                    value={form.startTime}
                    onChange={(e) => setForm({ ...form, startTime: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    End Time *
                  </label>
                  <input
                    type="time"
                    required
                    value={form.endTime}
                    onChange={(e) => setForm({ ...form, endTime: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Fee (BDT) *
                  </label>
                  <input
                    type="number"
                    min={100}
                    required
                    value={form.consultationFee}
                    onChange={(e) => setForm({ ...form, consultationFee: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Mode *
                  </label>
                  <select
                    value={form.mode}
                    onChange={(e) => setForm({ ...form, mode: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm"
                  >
                    <option value="Online">Online</option>
                    <option value="In-Person">In-Person</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-5 py-2 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
                >
                  {saving && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  {editingSlot ? "Update Slot" : "Publish Slot"}
                </button>
              </div>
            </motion.form>
          </div>
        )}
      </AnimatePresence>

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Delete Consultation Slot"
        description={`Remove the slot on ${deleteTarget?.date} (${deleteTarget?.startTime} – ${deleteTarget?.endTime})?`}
        confirmLabel="Delete Slot"
        loading={deleting}
        onConfirm={handleDelete}
        onClose={() => setDeleteTarget(null)}
      />
    </div>
  );
}
