"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { PanelLeft, X } from "lucide-react";
import { cn } from "@/lib/utils";

export function DashboardSidebar({ title, subtitle, links = [] }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const NavContent = () => (
    <div className="flex flex-col h-full">
      <div className="px-4 py-5 border-b border-slate-200 dark:border-slate-800">
        <p className="text-[11px] font-bold uppercase tracking-wider text-[#0D9488] dark:text-[#14B8A6]">
          {subtitle}
        </p>
        <h2 className="text-lg font-bold text-slate-900 dark:text-white mt-0.5">
          {title}
        </h2>
      </div>
      <nav className="p-3 space-y-1 flex-1 overflow-y-auto">
        {links.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className={cn(
                "flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors",
                isActive
                  ? "bg-[#0D9488] text-white shadow-xs"
                  : "text-slate-600 dark:text-slate-300 hover:bg-[#F0FDFA] dark:hover:bg-[#14B8A6]/10 hover:text-[#0D9488] dark:hover:text-[#14B8A6]"
              )}
            >
              {Icon && <Icon className="w-4 h-4 shrink-0" strokeWidth={1.75} />}
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );

  return (
    <>
      {/* Mobile Sidebar Trigger */}
      <div className="lg:hidden mb-4">
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] text-sm font-medium text-slate-700 dark:text-slate-200 cursor-pointer"
        >
          <PanelLeft className="w-4 h-4 text-[#0D9488]" strokeWidth={1.75} />
          {title} Menu
        </button>
      </div>

      {/* Desktop Persistent Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] h-fit sticky top-24 overflow-hidden">
        <NavContent />
      </aside>

      {/* Mobile Slide-Over Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              className="relative z-10 w-72 max-w-[85vw] bg-white dark:bg-[#111827] h-full shadow-2xl flex flex-col"
            >
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close sidebar"
                className="absolute right-3 top-4 p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-5 h-5" strokeWidth={1.75} />
              </button>
              <NavContent />
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
