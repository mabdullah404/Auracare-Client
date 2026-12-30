"use client";

import { useState, useEffect, useRef, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import {
  Sparkles,
  Send,
  ShieldAlert,
  BadgeCheck,
  ArrowRight,
  Loader2,
  Stethoscope,
  AlertCircle,
  CheckCircle2,
  Star,
} from "lucide-react";
import { toast } from "sonner";
import { apiRequest } from "@/lib/api/client";
import { formatBDT } from "@/lib/utils";

const STARTER_CHIPS = [
  "I have recurring throbbing headaches and dizziness for 3 days",
  "Mild chest tightness during brisk walking and high blood pressure",
  "আমার বাচ্চার ২ দিন ধরে জ্বর আর কাশি হচ্ছে",
  "Persistent itchy skin rash on my arms for a week",
  "Lower back and knee joint pain when climbing stairs",
];

function AiAssistantContent() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") || "";

  const [messages, setMessages] = useState([
    {
      role: "assistant",
      type: "welcome",
      content:
        "Hello! I am the AuraCare AI Health Assistant. Describe your symptoms in English, Bengali, or Banglish, and I will provide initial triage guidance, recommend the right medical department, and suggest verified AuraCare specialists.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);
  const initialSentRef = useRef(false);

  const sendMessage = async (textToSend) => {
    const query = String(textToSend || "").trim();
    if (!query || loading) return;

    const userMsg = { role: "user", content: query };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const history = messages
        .filter((m) => m.type !== "welcome")
        .slice(-4)
        .map((m) => ({
          role: m.role,
          content: m.role === "user" ? m.content : m.triage?.summary || m.content,
        }));

      const res = await apiRequest("/api/ai/triage", {
        method: "POST",
        auth: false,
        body: { message: query, history },
      });

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          type: "triage",
          triage: res.data,
        },
      ]);
    } catch (err) {
      toast.error(err.message || "AI Health Assistant is temporarily unavailable.");
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          type: "error",
          content: "I could not process your request right now. Please try again or browse our verified specialists directly.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (initialQuery && !initialSentRef.current) {
      initialSentRef.current = true;
      sendMessage(initialQuery);
    }
  }, [initialQuery]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  return (
    <div className="max-w-5xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10 flex-1 flex flex-col">
      {/* Header */}
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0D9488] dark:text-[#14B8A6]">
            <Sparkles className="w-4 h-4" strokeWidth={1.75} />
            Intelligent Clinical Triage
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
            AuraCare AI Health Assistant
          </h1>
        </div>
        <Link
          href="/specialists"
          className="inline-flex items-center gap-1.5 text-xs font-semibold px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-[#0D9488] text-slate-700 dark:text-slate-200 self-start"
        >
          <Stethoscope className="w-4 h-4 text-[#0D9488]" />
          Browse All Specialists
        </Link>
      </div>

      {/* Mandatory Medical Safety Disclaimer */}
      <div className="mb-6 rounded-2xl border border-[#0D9488]/25 bg-[#F0FDFA] dark:bg-[#14B8A6]/10 p-4 flex items-start gap-3">
        <ShieldAlert className="w-5 h-5 text-[#0D9488] dark:text-[#14B8A6] shrink-0 mt-0.5" strokeWidth={1.75} />
        <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          <strong className="font-semibold text-slate-900 dark:text-white">
            Medical Safety Disclaimer:{" "}
          </strong>
          AI triage recommendations are for informational guidance only and do not replace licensed medical diagnosis or emergency care. Call <strong>999</strong> for emergencies.
        </p>
      </div>

      {/* Chat Container */}
      <div className="flex-1 flex flex-col rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] overflow-hidden shadow-sm">
        <div className="flex-1 p-5 sm:p-6 space-y-5 overflow-y-auto max-h-[560px]">
          {messages.map((msg, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
            >
              {msg.role === "user" ? (
                <div className="max-w-[82%] rounded-2xl rounded-br-sm bg-[#0D9488] text-white px-4 py-3 text-sm leading-relaxed">
                  {msg.content}
                </div>
              ) : msg.type === "triage" && msg.triage ? (
                <div className="w-full max-w-3xl rounded-2xl rounded-bl-sm border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/60 p-5 space-y-4">
                  {/* Department + Urgency Badges */}
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0D9488] text-white text-xs font-bold">
                      <Stethoscope className="w-3.5 h-3.5" />
                      Recommended Department: {msg.triage.recommendedDepartment}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200">
                      {msg.triage.urgency}
                    </span>
                  </div>

                  {/* Summary */}
                  <p className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                    {msg.triage.summary}
                  </p>

                  {/* Self-Care Tips */}
                  {msg.triage.selfCareTips?.length > 0 && (
                    <div className="space-y-1.5">
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        Initial Safe Guidance
                      </p>
                      <ul className="space-y-1.5">
                        {msg.triage.selfCareTips.map((tip, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300"
                          >
                            <CheckCircle2 className="w-4 h-4 text-[#0D9488] shrink-0 mt-0.5" />
                            <span>{tip}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Red Flags */}
                  {msg.triage.redFlags && (
                    <div className="p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/50 flex items-start gap-2.5 text-xs text-rose-800 dark:text-rose-200">
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                      <div>
                        <strong className="font-semibold">When to seek urgent ER care: </strong>
                        {msg.triage.redFlags}
                      </div>
                    </div>
                  )}

                  {/* Suggested Verified Specialists from MongoDB */}
                  {msg.triage.suggestedSpecialists?.length > 0 && (
                    <div className="pt-2">
                      <p className="text-xs font-bold uppercase tracking-wider text-[#0D9488] dark:text-[#14B8A6] mb-3">
                        Suggested Verified {msg.triage.recommendedDepartment} Specialists
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {msg.triage.suggestedSpecialists.map((doc) => (
                          <Link
                            key={doc._id}
                            href={`/specialists/${doc._id}`}
                            className="group p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#111827] hover:border-[#0D9488] transition-all flex flex-col justify-between"
                          >
                            <div>
                              <div className="flex items-center gap-1.5">
                                <p className="text-xs font-bold text-slate-900 dark:text-white line-clamp-1">
                                  {doc.name}
                                </p>
                                {doc.isVerified && (
                                  <BadgeCheck className="w-3.5 h-3.5 text-[#0D9488] shrink-0" />
                                )}
                              </div>
                              <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">
                                {doc.clinicAffiliation}
                              </p>
                            </div>
                            <div className="mt-3 pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                              <span className="font-bold text-[#0D9488]">
                                {formatBDT(doc.consultationFee)}
                              </span>
                              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-600 dark:text-slate-300 group-hover:text-[#0D9488]">
                                <Star className="w-3 h-3 fill-[#0D9488] text-[#0D9488]" />
                                {doc.rating || 4.8}
                                <ArrowRight className="w-3 h-3" />
                              </span>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}

                  <p className="text-[11px] text-slate-400 italic pt-1">
                    {msg.triage.disclaimer}
                  </p>
                </div>
              ) : (
                <div className="max-w-[85%] rounded-2xl rounded-bl-sm border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/70 px-4 py-3 text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                  {msg.content}
                </div>
              )}
            </motion.div>
          ))}

          {loading && (
            <div className="flex items-center gap-2.5 text-xs text-slate-500">
              <Loader2 className="w-4 h-4 animate-spin text-[#0D9488]" />
              Analyzing symptoms &amp; matching verified AuraCare specialists...
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Quick Symptom Starter Chips */}
        <div className="px-5 py-3 border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/40 flex flex-wrap gap-2">
          {STARTER_CHIPS.map((chip) => (
            <button
              key={chip}
              type="button"
              onClick={() => sendMessage(chip)}
              disabled={loading}
              className="text-xs px-3 py-1.5 rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#111827] text-slate-600 dark:text-slate-300 hover:border-[#0D9488] hover:text-[#0D9488] transition-colors cursor-pointer disabled:opacity-50"
            >
              {chip}
            </button>
          ))}
        </div>

        {/* Input Form */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage(input);
          }}
          className="p-4 border-t border-slate-200 dark:border-slate-800 flex items-center gap-2.5 bg-white dark:bg-[#111827]"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Describe your symptoms in English or বাংলা / Banglish..."
            className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#0D9488]"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="px-5 py-2.5 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white text-sm font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer disabled:opacity-50"
          >
            <Send className="w-4 h-4" strokeWidth={1.75} />
            <span className="hidden sm:inline">Send</span>
          </button>
        </form>
      </div>
    </div>
  );
}

export default function AiAssistantPage() {
  return (
    <Suspense
      fallback={
        <div className="flex-1 flex items-center justify-center py-20">
          <Loader2 className="w-7 h-7 animate-spin text-[#0D9488]" />
        </div>
      }
    >
      <AiAssistantContent />
    </Suspense>
  );
}
