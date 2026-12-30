"use client";

import { useState } from "react";
import {
  PhoneCall,
  Mail,
  MapPin,
  Clock,
  ShieldAlert,
  Send,
  Loader2,
} from "lucide-react";
import { toast } from "sonner";
import { apiRequest } from "@/lib/api/client";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await apiRequest("/api/contacts", {
        method: "POST",
        auth: false,
        body: form,
      });
      toast.success(res.message || "Support ticket submitted successfully!");
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      toast.error(err.message || "Failed to send message.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <div className="max-w-2xl">
        <p className="text-xs font-bold uppercase tracking-wider text-[#0D9488] dark:text-[#14B8A6]">
          Clinical Care Desk
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mt-1">
          Contact &amp; Patient Support
        </h1>
        <p className="mt-2.5 text-sm sm:text-base text-slate-600 dark:text-slate-400">
          Have a question about an appointment, doctor verification, or SSLCommerz payment? Submit a support ticket and our care team will respond promptly.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Support Ticket Form */}
        <div className="lg:col-span-7 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-6 sm:p-8">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-5">
            Submit a Support Ticket
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your full name"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#0D9488]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#0D9488]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Subject *
              </label>
              <input
                type="text"
                required
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                placeholder="e.g. Appointment reschedule, Payment receipt, Doctor verification"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#0D9488]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Message *
              </label>
              <textarea
                rows={5}
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Describe how our team can assist you..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#0D9488]"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="px-6 py-3 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer disabled:opacity-60"
            >
              {submitting ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Send className="w-4 h-4" />
              )}
              {submitting ? "Submitting..." : "Submit Support Ticket"}
            </button>
          </form>
        </div>

        {/* Hotlines, Emergency Card & Interactive Map */}
        <div className="lg:col-span-5 space-y-5">
          {/* 24/7 Emergency Card */}
          <div className="rounded-3xl bg-[#0D9488] text-white p-6 space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-teal-100">
              <ShieldAlert className="w-4 h-4" /> 24/7 Emergency Helpline
            </div>
            <p className="text-2xl font-extrabold">National Emergency: 999</p>
            <p className="text-xs text-teal-100 leading-relaxed">
              For life-threatening symptoms (chest pain, severe breathing difficulty, sudden stroke signs), call 999 or visit the nearest emergency department immediately.
            </p>
          </div>

          {/* Contact Info */}
          <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-6 space-y-4 text-sm">
            <div className="flex items-start gap-3">
              <PhoneCall className="w-4 h-4 text-[#0D9488] mt-1 shrink-0" />
              <div>
                <p className="font-semibold text-slate-900 dark:text-white">Care Desk Hotline</p>
                <p className="text-slate-500 dark:text-slate-400">+880 9612-287222</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Mail className="w-4 h-4 text-[#0D9488] mt-1 shrink-0" />
              <div>
                <p className="font-semibold text-slate-900 dark:text-white">Support Email</p>
                <p className="text-slate-500 dark:text-slate-400">support@auracare.com</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-[#0D9488] mt-1 shrink-0" />
              <div>
                <p className="font-semibold text-slate-900 dark:text-white">Headquarters</p>
                <p className="text-slate-500 dark:text-slate-400">
                  House 42, Gulshan Avenue, Dhaka 1212, Bangladesh
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="w-4 h-4 text-[#0D9488] mt-1 shrink-0" />
              <div>
                <p className="font-semibold text-slate-900 dark:text-white">Support Hours</p>
                <p className="text-slate-500 dark:text-slate-400">24/7 Digital Care Desk</p>
              </div>
            </div>
          </div>

          {/* Interactive Embedded Map */}
          <div className="rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 h-56">
            <iframe
              title="AuraCare Dhaka HQ Map"
              src="https://www.openstreetmap.org/export/embed.html?bbox=90.4060%2C23.7840%2C90.4240%2C23.7980&layer=mapnik&marker=23.7925%2C90.4150"
              className="w-full h-full border-0"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
