"use client";

import { useState, useEffect } from "react";
import { Upload, Save, Loader2, BadgeCheck } from "lucide-react";
import { toast } from "sonner";
import { apiRequest, uploadImageFile } from "@/lib/api/client";

const DEPARTMENTS = [
  "Cardiology",
  "Neurology",
  "Pediatrics",
  "Dermatology",
  "Orthopedics",
  "General Medicine",
];

export default function OperatorCredentialsPage() {
  const [form, setForm] = useState({
    name: "",
    department: "General Medicine",
    specialty: "",
    bmdcNumber: "",
    clinicAffiliation: "",
    city: "Dhaka",
    consultationFee: 1200,
    experienceYears: 5,
    bio: "",
    licenseCertificateUrl: "",
    verificationStatus: "PENDING",
    isVerified: false,
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    apiRequest("/api/specialists/me/profile")
      .then((res) => {
        if (res.data) setForm((prev) => ({ ...prev, ...res.data }));
      })
      .catch((err) => toast.error(err.message || "Failed to load credentials."))
      .finally(() => setLoading(false));
  }, []);

  const handleCertUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadImageFile(file);
      if (url) {
        setForm((prev) => ({ ...prev, licenseCertificateUrl: url }));
        toast.success("Medical license certificate uploaded!");
      }
    } catch (err) {
      toast.error(err.message || "Upload failed.");
    } finally {
      setUploading(false);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await apiRequest("/api/specialists/me/profile", {
        method: "PATCH",
        body: {
          name: form.name,
          department: form.department,
          specialty: form.specialty,
          bmdcNumber: form.bmdcNumber,
          clinicAffiliation: form.clinicAffiliation,
          city: form.city,
          consultationFee: Number(form.consultationFee),
          experienceYears: Number(form.experienceYears),
          bio: form.bio,
          licenseCertificateUrl: form.licenseCertificateUrl,
        },
      });
      toast.success("Specialist credentials saved successfully.");
    } catch (err) {
      toast.error(err.message || "Failed to save credentials.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="w-7 h-7 animate-spin text-[#0D9488]" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            Credentials &amp; Verification Docs
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Maintain accurate BMDC licensing details and clinic affiliation for Admin verification.
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F0FDFA] dark:bg-[#14B8A6]/15 text-xs font-bold text-[#0D9488] self-start">
          <BadgeCheck className="w-4 h-4" />
          Status: {form.verificationStatus}
        </span>
      </div>

      <form
        onSubmit={handleSave}
        className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-6 sm:p-8 space-y-5"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold mb-1.5">Display Name</label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1.5">Department</label>
            <select
              value={form.department}
              onChange={(e) => setForm({ ...form, department: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm"
            >
              {DEPARTMENTS.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold mb-1.5">Specialty Title</label>
            <input
              type="text"
              required
              value={form.specialty}
              onChange={(e) => setForm({ ...form, specialty: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1.5">BMDC Registration Number</label>
            <input
              type="text"
              required
              value={form.bmdcNumber}
              onChange={(e) => setForm({ ...form, bmdcNumber: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold mb-1.5">Clinic / Hospital Affiliation</label>
            <input
              type="text"
              value={form.clinicAffiliation}
              onChange={(e) => setForm({ ...form, clinicAffiliation: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1.5">City</label>
            <input
              type="text"
              value={form.city}
              onChange={(e) => setForm({ ...form, city: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold mb-1.5">Consultation Fee (BDT)</label>
            <input
              type="number"
              min={100}
              value={form.consultationFee}
              onChange={(e) => setForm({ ...form, consultationFee: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1.5">Experience (Years)</label>
            <input
              type="number"
              min={0}
              value={form.experienceYears}
              onChange={(e) => setForm({ ...form, experienceYears: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold mb-1.5">Clinical Biography</label>
          <textarea
            rows={4}
            value={form.bio}
            onChange={(e) => setForm({ ...form, bio: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm"
          />
        </div>

        {/* Medical License Certificate Upload via ImgBB */}
        <div>
          <label className="block text-xs font-semibold mb-1.5">
            Medical License / BMDC Certificate (ImgBB Upload)
          </label>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
            <label className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-[#0D9488] text-xs font-semibold inline-flex items-center gap-2 cursor-pointer">
              {uploading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Upload className="w-4 h-4 text-[#0D9488]" />
              )}
              {uploading ? "Uploading Certificate..." : "Upload License Image"}
              <input type="file" accept="image/*" onChange={handleCertUpload} className="hidden" />
            </label>
            {form.licenseCertificateUrl && (
              <a
                href={form.licenseCertificateUrl}
                target="_blank"
                rel="noreferrer"
                className="text-xs font-semibold text-[#0D9488] hover:underline"
              >
                View Uploaded Certificate →
              </a>
            )}
          </div>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="px-6 py-2.5 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white text-sm font-semibold inline-flex items-center gap-2 cursor-pointer disabled:opacity-60"
        >
          {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
          Save Credentials
        </button>
      </form>
    </div>
  );
}
