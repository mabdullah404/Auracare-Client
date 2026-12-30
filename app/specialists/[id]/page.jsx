"use client";

import { useState, useEffect, use } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  BadgeCheck,
  Star,
  MapPin,
  Building2,
  Clock,
  Languages,
  Bookmark,
  Calendar,
  Video,
  Hospital,
  ShieldCheck,
  Loader2,
  ArrowLeft,
  FileBadge,
} from "lucide-react";
import { toast } from "sonner";
import { useSession } from "@/lib/auth-client";
import { apiRequest } from "@/lib/api/client";
import { formatBDT, formatDate } from "@/lib/utils";

export default function SpecialistDetailPage({ params }) {
  const { id } = use(params);
  const router = useRouter();
  const { data: session } = useSession();

  const [specialist, setSpecialist] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isSaved, setIsSaved] = useState(false);

  // Booking State
  const [selectedSlotId, setSelectedSlotId] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [symptoms, setSymptoms] = useState("");
  const [medicalHistory, setMedicalHistory] = useState("");
  const [bookingLoading, setBookingLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    apiRequest(`/api/specialists/${id}`, { auth: false })
      .then((res) => {
        setSpecialist(res.data);
        const firstAvailable = (res.data?.slots || []).find((s) => !s.isBooked);
        if (firstAvailable) setSelectedSlotId(String(firstAvailable._id));
      })
      .catch((err) => {
        toast.error(err.message || "Specialist not found.");
      })
      .finally(() => setLoading(false));
  }, [id]);

  useEffect(() => {
    if (session?.user?.phone && !contactPhone) {
      setContactPhone(session.user.phone);
    }
    if (!session?.user) return;
    apiRequest("/api/wishlist")
      .then((res) => setIsSaved((res.doctorIds || []).includes(String(id))))
      .catch(() => {});
  }, [session?.user, id]);

  const handleToggleSave = async () => {
    if (!session?.user) {
      toast.info("Please sign in to save this specialist.");
      return;
    }
    try {
      const res = await apiRequest(`/api/wishlist/toggle/${id}`, { method: "POST" });
      setIsSaved(res.saved);
      toast.success(res.message);
    } catch (err) {
      toast.error(err.message || "Failed to update saved list.");
    }
  };

  const handleBookAndPay = async (e) => {
    e.preventDefault();
    if (!session?.user) {
      toast.info("Please sign in to book an appointment.");
      router.push(`/login?redirectTo=/specialists/${id}`);
      return;
    }
    if (!selectedSlotId) {
      toast.error("Please select an available consultation slot.");
      return;
    }
    if (!contactPhone.trim() || !symptoms.trim()) {
      toast.error("Contact phone and primary symptoms are required.");
      return;
    }

    setBookingLoading(true);
    try {
      const apptRes = await apiRequest("/api/appointments", {
        method: "POST",
        body: {
          slotId: selectedSlotId,
          contactPhone: contactPhone.trim(),
          symptoms: symptoms.trim(),
          medicalHistory: medicalHistory.trim(),
        },
      });

      const appointmentId = apptRes.data?._id;
      const payRes = await apiRequest("/api/payments/init", {
        method: "POST",
        body: { appointmentId },
      });

      if (payRes.data?.gatewayPageUrl) {
        toast.success("Redirecting to SSLCommerz secure payment...");
        window.location.href = payRes.data.gatewayPageUrl;
      } else {
        toast.success("Appointment created!");
        router.push("/dashboard/patient");
      }
    } catch (err) {
      toast.error(err.message || "Booking failed. Please try another slot.");
      setBookingLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center py-24">
        <Loader2 className="w-8 h-8 animate-spin text-[#0D9488]" />
      </div>
    );
  }

  if (!specialist) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h1 className="text-xl font-bold text-slate-900 dark:text-white">
          Specialist not found
        </h1>
        <Link
          href="/specialists"
          className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0D9488]"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Specialists
        </Link>
      </div>
    );
  }

  const slots = specialist.slots || [];
  const selectedSlot = slots.find((s) => String(s._id) === selectedSlotId);

  return (
    <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10">
      <Link
        href="/specialists"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-[#0D9488] mb-6"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Find Specialists
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Complete Specialist Profile */}
        <div className="lg:col-span-7 space-y-6">
          <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row items-start gap-5">
              {specialist.image ? (
                <img
                  src={specialist.image}
                  alt={specialist.name}
                  className="w-24 h-24 rounded-2xl object-cover border border-slate-200 dark:border-slate-700 shrink-0"
                />
              ) : (
                <div className="w-24 h-24 rounded-2xl bg-[#F0FDFA] text-[#0D9488] flex items-center justify-center text-2xl font-bold shrink-0">
                  {specialist.name?.charAt(0)}
                </div>
              )}

              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="inline-block text-xs font-semibold px-3 py-1 rounded-full bg-[#F0FDFA] dark:bg-[#14B8A6]/15 text-[#0D9488] dark:text-[#14B8A6]">
                      {specialist.department}
                    </span>
                    <h1 className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                      {specialist.name}
                      {specialist.isVerified && (
                        <BadgeCheck className="w-5 h-5 text-[#0D9488] shrink-0" strokeWidth={2} />
                      )}
                    </h1>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      {specialist.specialty}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleToggleSave}
                    className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-[#0D9488] text-slate-600 dark:text-slate-300 cursor-pointer shrink-0"
                    aria-label="Bookmark specialist"
                  >
                    <Bookmark
                      className={`w-4 h-4 ${
                        isSaved ? "fill-[#0D9488] text-[#0D9488]" : ""
                      }`}
                      strokeWidth={1.75}
                    />
                  </button>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {(specialist.qualifications || []).map((q) => (
                    <span
                      key={q}
                      className="text-xs font-medium px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                    >
                      {q}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-slate-100 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-sm text-slate-600 dark:text-slate-300">
              <div className="flex items-center gap-2.5">
                <FileBadge className="w-4 h-4 text-[#0D9488] shrink-0" strokeWidth={1.75} />
                <span>BMDC Reg: <strong>{specialist.bmdcNumber || "Verified"}</strong></span>
              </div>
              <div className="flex items-center gap-2.5">
                <Star className="w-4 h-4 fill-[#0D9488] text-[#0D9488] shrink-0" />
                <span>
                  <strong>{specialist.rating ? Number(specialist.rating).toFixed(1) : "New"}</strong>{" "}
                  ({specialist.reviewCount || 0} verified reviews)
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Building2 className="w-4 h-4 text-[#0D9488] shrink-0" strokeWidth={1.75} />
                <span>{specialist.clinicAffiliation}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-[#0D9488] shrink-0" strokeWidth={1.75} />
                <span>{specialist.city}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#0D9488] shrink-0" strokeWidth={1.75} />
                <span>{specialist.experienceYears || 5}+ Years Clinical Experience</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Languages className="w-4 h-4 text-[#0D9488] shrink-0" strokeWidth={1.75} />
                <span>{(specialist.languages || ["English", "Bengali"]).join(", ")}</span>
              </div>
            </div>

            {specialist.bio && (
              <div className="mt-6 pt-6 border-t border-slate-100 dark:border-slate-800">
                <h2 className="text-sm font-bold text-slate-900 dark:text-white mb-2">
                  Clinical Biography
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {specialist.bio}
                </p>
              </div>
            )}
          </div>

          {/* Patient Reviews Section */}
          <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-6 sm:p-8">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">
              Patient Reviews ({specialist.reviews?.length || 0})
            </h2>
            {!specialist.reviews || specialist.reviews.length === 0 ? (
              <p className="text-sm text-slate-500 dark:text-slate-400">
                No patient reviews yet. Reviews appear after completed consultations.
              </p>
            ) : (
              <div className="space-y-4">
                {specialist.reviews.map((rev) => (
                  <div
                    key={rev._id}
                    className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-semibold text-slate-900 dark:text-white">
                        {rev.patientName}
                      </p>
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-[#0D9488]">
                        <Star className="w-3.5 h-3.5 fill-[#0D9488]" /> {rev.rating}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
                      {rev.comment}
                    </p>
                    <p className="mt-2 text-[11px] text-slate-400">
                      {formatDate(rev.createdAt)}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right: Interactive Slot Selection & Booking Panel */}
        <div className="lg:col-span-5">
          <div className="sticky top-24 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-6 shadow-lg shadow-slate-900/5">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">Consultation Fee</p>
                <p className="text-2xl font-extrabold text-slate-900 dark:text-white">
                  {formatBDT(selectedSlot?.consultationFee || specialist.consultationFee)}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F0FDFA] dark:bg-[#14B8A6]/15 text-xs font-semibold text-[#0D9488] dark:text-[#14B8A6]">
                <ShieldCheck className="w-3.5 h-3.5" /> Guaranteed Slot
              </span>
            </div>

            <form onSubmit={handleBookAndPay} className="mt-5 space-y-5">
              {/* Available Time Slots */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2.5">
                  Select Upcoming Consultation Slot
                </label>
                {slots.length === 0 ? (
                  <p className="text-xs text-slate-500 p-4 rounded-xl bg-slate-50 dark:bg-slate-900">
                    No upcoming slots published yet. Please check back soon.
                  </p>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-64 overflow-y-auto pr-1">
                    {slots.map((slot) => {
                      const isSelected = String(slot._id) === selectedSlotId;
                      return (
                        <button
                          key={slot._id}
                          type="button"
                          disabled={slot.isBooked}
                          onClick={() => setSelectedSlotId(String(slot._id))}
                          className={`p-3 rounded-xl border text-left transition-all ${
                            slot.isBooked
                              ? "border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900/50 opacity-55 cursor-not-allowed"
                              : isSelected
                              ? "border-[#0D9488] bg-[#F0FDFA] dark:bg-[#14B8A6]/15 ring-1 ring-[#0D9488] cursor-pointer"
                              : "border-slate-200 dark:border-slate-700 hover:border-[#0D9488] cursor-pointer"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-1 text-xs font-bold text-slate-900 dark:text-white">
                            <span className="inline-flex items-center gap-1">
                              <Calendar className="w-3.5 h-3.5 text-[#0D9488]" />
                              {slot.date}
                            </span>
                            <span
                              className={`text-[10px] px-1.5 py-0.5 rounded-md font-semibold ${
                                slot.isBooked
                                  ? "bg-slate-200 dark:bg-slate-800 text-slate-500"
                                  : "bg-[#0D9488]/10 text-[#0D9488] dark:text-[#14B8A6]"
                              }`}
                            >
                              {slot.isBooked ? "Booked" : "Available"}
                            </span>
                          </div>
                          <p className="mt-1 text-xs font-semibold text-slate-700 dark:text-slate-200">
                            {slot.startTime} – {slot.endTime}
                          </p>
                          <p className="mt-0.5 text-[11px] text-slate-500 inline-flex items-center gap-1">
                            {slot.mode === "Online" ? (
                              <Video className="w-3 h-3 text-[#0D9488]" />
                            ) : (
                              <Hospital className="w-3 h-3 text-[#0D9488]" />
                            )}
                            {slot.mode} · {formatBDT(slot.consultationFee)}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Contact Phone Number *
                </label>
                <input
                  type="tel"
                  required
                  value={contactPhone}
                  onChange={(e) => setContactPhone(e.target.value)}
                  placeholder="+880 17XX-XXXXXX"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#0D9488]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Primary Symptoms / Reason for Visit *
                </label>
                <textarea
                  rows={3}
                  required
                  value={symptoms}
                  onChange={(e) => setSymptoms(e.target.value)}
                  placeholder="Describe your symptoms, duration, and key concerns..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#0D9488]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Relevant Medical History (Optional)
                </label>
                <textarea
                  rows={2}
                  value={medicalHistory}
                  onChange={(e) => setMedicalHistory(e.target.value)}
                  placeholder="Current medications, allergies, chronic conditions..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#0D9488]"
                />
              </div>

              <button
                type="submit"
                disabled={bookingLoading || !selectedSlotId}
                className="w-full py-3 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white text-sm font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
              >
                {bookingLoading && <Loader2 className="w-4 h-4 animate-spin" />}
                {bookingLoading
                  ? "Initializing SSLCommerz..."
                  : "Confirm & Pay via SSLCommerz"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
