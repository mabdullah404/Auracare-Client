"use client";

import { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  User,
  Mail,
  Lock,
  Phone,
  Stethoscope,
  Upload,
  CheckCircle2,
  Circle,
  Loader2,
  Building2,
  MapPin,
  FileBadge,
} from "lucide-react";
import { toast } from "sonner";
import { signUp, useSession } from "@/lib/auth-client";
import { apiRequest, uploadImageFile } from "@/lib/api/client";
import { AuraCareLogo } from "@/components/AuraCareLogo";
import { getDashboardPath } from "@/lib/utils";

const DEPARTMENTS = [
  "Cardiology",
  "Neurology",
  "Pediatrics",
  "Dermatology",
  "Orthopedics",
  "General Medicine",
];

function RegisterContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { data: session, isPending } = useSession();

  const initialRole =
    searchParams.get("role")?.toUpperCase() === "OPERATOR" ? "OPERATOR" : "USER";

  const [role, setRole] = useState(initialRole);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [uploadingImg, setUploadingImg] = useState(false);

  // Specialist (OPERATOR) dynamic fields
  const [department, setDepartment] = useState("Cardiology");
  const [specialty, setSpecialty] = useState("");
  const [bmdcNumber, setBmdcNumber] = useState("");
  const [consultationFee, setConsultationFee] = useState("1500");
  const [clinicAffiliation, setClinicAffiliation] = useState("");
  const [city, setCity] = useState("Dhaka");

  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!isPending && session?.user) {
      router.replace(getDashboardPath(session.user.role));
    }
  }, [session, isPending, router]);

  // Password validation rules
  const hasMinLength = password.length >= 6;
  const hasUppercase = /[A-Z]/.test(password);
  const hasLowercase = /[a-z]/.test(password);
  const isPasswordValid = hasMinLength && hasUppercase && hasLowercase;

  const handleAvatarUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingImg(true);
    try {
      const url = await uploadImageFile(file);
      if (url) {
        setImageUrl(url);
        toast.success("Profile photo uploaded successfully.");
      }
    } catch (err) {
      toast.error(err.message || "Failed to upload image.");
    } finally {
      setUploadingImg(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isPasswordValid) {
      toast.error("Password must be at least 6 characters with 1 uppercase and 1 lowercase letter.");
      return;
    }

    if (role === "OPERATOR" && (!bmdcNumber.trim() || !specialty.trim())) {
      toast.error("Please provide your Specialty Title and BMDC/License Number.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await signUp.email({
        name: name.trim(),
        email: email.trim().toLowerCase(),
        password,
        image: imageUrl || undefined,
        role,
        phone: phone.trim(),
      });

      if (res.error) {
        toast.error(res.error.message || "Registration failed.");
        setSubmitting(false);
        return;
      }

      // If registering as Doctor/Operator, create their PENDING specialist record
      if (role === "OPERATOR") {
        try {
          await apiRequest("/api/profile/operator-onboarding", {
            method: "POST",
            token: res.data?.token,
            body: {
              department,
              specialty: specialty.trim(),
              bmdcNumber: bmdcNumber.trim(),
              consultationFee: Number(consultationFee) || 1500,
              clinicAffiliation: clinicAffiliation.trim() || "AuraCare Telehealth Clinic",
              city: city.trim() || "Dhaka",
              phone: phone.trim(),
              image: imageUrl,
            },
          });
        } catch {
          // Operator can also complete credentials inside dashboard
        }
      }

      toast.success(
        role === "OPERATOR"
          ? "Specialist account created! Your credentials are pending Admin verification."
          : "Welcome to AuraCare! Your account is ready."
      );
      router.push(getDashboardPath(role));
      router.refresh();
    } catch (err) {
      toast.error(err.message || "Could not complete registration.");
      setSubmitting(false);
    }
  };

  return (
    <div className="flex-1 flex items-center justify-center px-4 py-12 clinical-grid-bg">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-xl rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-6 sm:p-8 shadow-xl shadow-slate-900/5"
      >
        <div className="text-center mb-6">
          <Link href="/" className="inline-block mb-3">
            <AuraCareLogo size={36} />
          </Link>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            Create Your AuraCare Account
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Join as a Patient or register as a Licensed Medical Specialist
          </p>
        </div>

        {/* Role Selector */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <button
            type="button"
            onClick={() => setRole("USER")}
            className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
              role === "USER"
                ? "border-[#0D9488] bg-[#F0FDFA] dark:bg-[#14B8A6]/15"
                : "border-slate-200 dark:border-slate-800 hover:border-slate-300"
            }`}
          >
            <User className="w-5 h-5 text-[#0D9488] dark:text-[#14B8A6] mb-1.5" strokeWidth={1.75} />
            <p className="text-sm font-bold text-slate-900 dark:text-white">Patient (User)</p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Book verified doctors &amp; AI triage
            </p>
          </button>

          <button
            type="button"
            onClick={() => setRole("OPERATOR")}
            className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
              role === "OPERATOR"
                ? "border-[#0D9488] bg-[#F0FDFA] dark:bg-[#14B8A6]/15"
                : "border-slate-200 dark:border-slate-800 hover:border-slate-300"
            }`}
          >
            <Stethoscope className="w-5 h-5 text-[#0D9488] dark:text-[#14B8A6] mb-1.5" strokeWidth={1.75} />
            <p className="text-sm font-bold text-slate-900 dark:text-white">
              Specialist (Operator)
            </p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Manage slots, patients &amp; earnings
            </p>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Full Name *
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" strokeWidth={1.75} />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={role === "OPERATOR" ? "Dr. Ayesha Rahman" : "Arafat Karim"}
                  className="w-full pl-10 pr-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#0D9488]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Phone Number *
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" strokeWidth={1.75} />
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+880 17XX-XXXXXX"
                  className="w-full pl-10 pr-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#0D9488]"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Email Address *
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" strokeWidth={1.75} />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full pl-10 pr-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#0D9488]"
              />
            </div>
          </div>

          {/* Password + Live Visual Strength Checklist */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Password *
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" strokeWidth={1.75} />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Create a secure password"
                className="w-full pl-10 pr-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#0D9488]"
              />
            </div>
            <div className="mt-2 flex flex-wrap gap-3 text-[11px]">
              {[
                { ok: hasMinLength, label: "6+ characters" },
                { ok: hasUppercase, label: "1 uppercase (A-Z)" },
                { ok: hasLowercase, label: "1 lowercase (a-z)" },
              ].map((rule) => (
                <span
                  key={rule.label}
                  className={`inline-flex items-center gap-1 font-medium ${
                    rule.ok
                      ? "text-[#0D9488] dark:text-[#14B8A6]"
                      : "text-slate-400"
                  }`}
                >
                  {rule.ok ? (
                    <CheckCircle2 className="w-3.5 h-3.5" strokeWidth={2} />
                  ) : (
                    <Circle className="w-3.5 h-3.5" strokeWidth={1.75} />
                  )}
                  {rule.label}
                </span>
              ))}
            </div>
          </div>

          {/* Profile Image Upload (ImgBB or direct URL) */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Profile Photo (ImgBB Upload or Image URL)
            </label>
            <div className="flex items-center gap-3">
              {imageUrl ? (
                <img
                  src={imageUrl}
                  alt="Preview"
                  className="w-11 h-11 rounded-xl object-cover border border-slate-200 dark:border-slate-700 shrink-0"
                />
              ) : (
                <div className="w-11 h-11 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400 shrink-0">
                  <User className="w-5 h-5" />
                </div>
              )}
              <input
                type="url"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                placeholder="https://i.ibb.co/... or upload file"
                className="flex-1 px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-[#0D9488]"
              />
              <label className="px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-[#0D9488] text-xs font-semibold text-slate-700 dark:text-slate-200 inline-flex items-center gap-1.5 cursor-pointer shrink-0">
                {uploadingImg ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Upload className="w-3.5 h-3.5 text-[#0D9488]" />
                )}
                Upload
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleAvatarUpload}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          {/* Dynamic Specialist Credential Fields */}
          <AnimatePresence>
            {role === "OPERATOR" && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <div className="pt-4 mt-2 border-t border-slate-200 dark:border-slate-800 space-y-4">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0D9488] dark:text-[#14B8A6]">
                    <FileBadge className="w-4 h-4" strokeWidth={1.75} />
                    Specialist Clinical Credentials (Admin Reviewed)
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                        Medical Department *
                      </label>
                      <select
                        value={department}
                        onChange={(e) => setDepartment(e.target.value)}
                        className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#0D9488]"
                      >
                        {DEPARTMENTS.map((d) => (
                          <option key={d} value={d}>
                            {d}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                        Specialty Title *
                      </label>
                      <input
                        type="text"
                        required={role === "OPERATOR"}
                        value={specialty}
                        onChange={(e) => setSpecialty(e.target.value)}
                        placeholder="e.g. Senior Cardiologist"
                        className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#0D9488]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                        BMDC / License Number *
                      </label>
                      <input
                        type="text"
                        required={role === "OPERATOR"}
                        value={bmdcNumber}
                        onChange={(e) => setBmdcNumber(e.target.value)}
                        placeholder="BMDC-A-XXXXX"
                        className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#0D9488]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                        Consultation Fee (BDT) *
                      </label>
                      <input
                        type="number"
                        min={100}
                        required={role === "OPERATOR"}
                        value={consultationFee}
                        onChange={(e) => setConsultationFee(e.target.value)}
                        placeholder="1500"
                        className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#0D9488]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                        Clinic / Hospital Affiliation
                      </label>
                      <div className="relative">
                        <Building2 className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          value={clinicAffiliation}
                          onChange={(e) => setClinicAffiliation(e.target.value)}
                          placeholder="United Hospital, Gulshan"
                          className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#0D9488]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                        City
                      </label>
                      <div className="relative">
                        <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          value={city}
                          onChange={(e) => setCity(e.target.value)}
                          placeholder="Dhaka"
                          className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#0D9488]"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <button
            type="submit"
            disabled={submitting || !isPasswordValid}
            className="w-full py-3 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white text-sm font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 mt-2"
          >
            {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
            {submitting
              ? "Creating Account..."
              : role === "OPERATOR"
              ? "Submit Specialist Registration"
              : "Create Patient Account"}
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-slate-600 dark:text-slate-400">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-semibold text-[#0D9488] dark:text-[#14B8A6] hover:underline"
          >
            Sign in here
          </Link>
        </p>
      </motion.div>
    </div>
  );
}

export default function RegisterPage() {
  return (
    <Suspense
      fallback={
        <div className="flex-1 flex items-center justify-center py-20">
          <Loader2 className="w-7 h-7 animate-spin text-[#0D9488]" />
        </div>
      }
    >
      <RegisterContent />
    </Suspense>
  );
}
