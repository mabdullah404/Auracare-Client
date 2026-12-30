import Link from "next/link";
import { ShieldAlert, Linkedin, Github, Mail } from "lucide-react";
import { AuraCareLogo } from "@/components/AuraCareLogo";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0B1120] mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        {/* Health Disclaimer Box */}
        <div className="mb-10 rounded-2xl border border-[#0D9488]/25 bg-[#F0FDFA] dark:bg-[#14B8A6]/10 p-4 sm:p-5 flex items-start gap-3.5">
          <ShieldAlert
            className="w-5 h-5 text-[#0D9488] dark:text-[#14B8A6] shrink-0 mt-0.5"
            strokeWidth={1.75}
          />
          <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            <strong className="font-semibold text-slate-900 dark:text-white">
              Medical &amp; Health Disclaimer:{" "}
            </strong>
            AuraCare platform content and AI triage insights are for informational support only and do not replace licensed clinical consultation. In case of a medical emergency, contact emergency services immediately.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="space-y-4">
            <AuraCareLogo size={32} />
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Connecting patients with BMDC-verified specialists, transparent consultation slots, instant SSLCommerz booking, and intelligent AI health triage.
            </p>
            <div className="flex items-center gap-2.5 pt-1">
              {/* Modern X (Twitter) 1-color Logo */}
              <a
                href="https://x.com"
                target="_blank"
                rel="noreferrer"
                aria-label="AuraCare on X"
                className="w-9 h-9 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] flex items-center justify-center text-slate-600 dark:text-slate-300 hover:border-[#0D9488] hover:text-[#0D9488] dark:hover:text-[#14B8A6] transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                aria-label="AuraCare on LinkedIn"
                className="w-9 h-9 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] flex items-center justify-center text-slate-600 dark:text-slate-300 hover:border-[#0D9488] hover:text-[#0D9488] dark:hover:text-[#14B8A6] transition-colors"
              >
                <Linkedin className="w-4 h-4" strokeWidth={1.75} />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                aria-label="AuraCare on GitHub"
                className="w-9 h-9 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] flex items-center justify-center text-slate-600 dark:text-slate-300 hover:border-[#0D9488] hover:text-[#0D9488] dark:hover:text-[#14B8A6] transition-colors"
              >
                <Github className="w-4 h-4" strokeWidth={1.75} />
              </a>
              <a
                href="mailto:support@auracare.com"
                aria-label="Email AuraCare"
                className="w-9 h-9 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] flex items-center justify-center text-slate-600 dark:text-slate-300 hover:border-[#0D9488] hover:text-[#0D9488] dark:hover:text-[#14B8A6] transition-colors"
              >
                <Mail className="w-4 h-4" strokeWidth={1.75} />
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div>
            <h4 className="text-sm font-semibold text-slate-900 dark:text-white mb-4">
              Platform
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <Link href="/specialists" className="hover:text-[#0D9488] dark:hover:text-[#14B8A6] transition-colors">
                  Find Specialists
                </Link>
              </li>
              <li>
                <Link href="/departments" className="hover:text-[#0D9488] dark:hover:text-[#14B8A6] transition-colors">
                  Clinics &amp; Departments
                </Link>
              </li>
              <li>
                <Link href="/ai-assistant" className="hover:text-[#0D9488] dark:hover:text-[#14B8A6] transition-colors">
                  AI Health Assistant
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#0D9488] dark:hover:text-[#14B8A6] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#0D9488] dark:hover:text-[#14B8A6] transition-colors">
                  Contact &amp; Support
                </Link>
              </li>
            </ul>
          </div>

          {/* Role Portals */}
          <div>
            <h4 className="text-sm font-semibold text-slate-900 dark:text-white mb-4">
              Care Portals
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <Link href="/dashboard/patient" className="hover:text-[#0D9488] dark:hover:text-[#14B8A6] transition-colors">
                  Patient Dashboard
                </Link>
              </li>
              <li>
                <Link href="/dashboard/operator" className="hover:text-[#0D9488] dark:hover:text-[#14B8A6] transition-colors">
                  Specialist / Clinic Portal
                </Link>
              </li>
              <li>
                <Link href="/dashboard/admin" className="hover:text-[#0D9488] dark:hover:text-[#14B8A6] transition-colors">
                  Admin Governance
                </Link>
              </li>
              <li>
                <Link href="/register?role=OPERATOR" className="hover:text-[#0D9488] dark:hover:text-[#14B8A6] transition-colors">
                  Join as a Verified Doctor
                </Link>
              </li>
            </ul>
          </div>

          {/* Clinical Support */}
          <div>
            <h4 className="text-sm font-semibold text-slate-900 dark:text-white mb-4">
              Clinical Support
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
              <li>24/7 Care Desk: +880 9612-287222</li>
              <li>Emergency Ambulance: 999 (National)</li>
              <li>Email: support@auracare.com</li>
              <li>HQ: Gulshan Avenue, Dhaka 1212</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
          <p>© 2026 AuraCare. All rights reserved.</p>
          <p>Secured with SSLCommerz &amp; End-to-End Encrypted Clinical Records</p>
        </div>
      </div>
    </footer>
  );
}
