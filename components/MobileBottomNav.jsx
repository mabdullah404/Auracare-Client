"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import {
  Home,
  Stethoscope,
  Sparkles,
  Building2,
  LayoutDashboard,
  UserCircle2,
} from "lucide-react";
import { useSession } from "@/lib/auth-client";
import { cn, getDashboardPath } from "@/lib/utils";

/**
 * App-Grade Mobile Bottom Navigation Bar (5 Actions)
 * Designed for responsive mobile web and APK/PWA standalone wrappers (safe-area aware).
 */
export function MobileBottomNav() {
  const pathname = usePathname();
  const { data: session } = useSession();

  const user = session?.user;
  const portalHref = user ? getDashboardPath(user.role) : "/login";

  const items = [
    {
      label: "Home",
      href: "/",
      icon: Home,
      isActive: pathname === "/",
    },
    {
      label: "Doctors",
      href: "/specialists",
      icon: Stethoscope,
      isActive: pathname.startsWith("/specialists"),
    },
    {
      label: "AI Care",
      href: "/ai-assistant",
      icon: Sparkles,
      isCenter: true,
      isActive: pathname.startsWith("/ai-assistant"),
    },
    {
      label: "Clinics",
      href: "/departments",
      icon: Building2,
      isActive: pathname.startsWith("/departments"),
    },
    {
      label: user ? "Portal" : "Account",
      href: portalHref,
      icon: user ? LayoutDashboard : UserCircle2,
      isActive:
        pathname.startsWith("/dashboard") ||
        pathname === "/login" ||
        pathname === "/register" ||
        pathname === "/profile",
    },
  ];

  return (
    <nav
      aria-label="Mobile Bottom Navigation"
      className="md:hidden fixed bottom-0 inset-x-0 z-50 px-3 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-1.5 pointer-events-none"
    >
      <div className="pointer-events-auto max-w-md mx-auto rounded-2xl border border-slate-200/90 dark:border-slate-800/90 bg-white/92 dark:bg-[#0B1120]/92 backdrop-blur-xl shadow-[0_10px_30px_-10px_rgba(15,23,42,0.18)] dark:shadow-[0_12px_32px_-10px_rgba(0,0,0,0.65)] px-1.5 py-1.5">
        <div className="grid grid-cols-5 items-end gap-1">
          {items.map((item) => {
            const Icon = item.icon;

            if (item.isCenter) {
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex flex-col items-center justify-center -mt-5 group focus:outline-none"
                >
                  <motion.div
                    whileTap={{ scale: 0.92 }}
                    className={cn(
                      "w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg transition-all border-2 border-white dark:border-[#0B1120]",
                      item.isActive
                        ? "bg-[#0F766E] text-white shadow-[#0D9488]/40 ring-4 ring-[#0D9488]/20"
                        : "bg-[#0D9488] hover:bg-[#0F766E] text-white shadow-[#0D9488]/30"
                    )}
                  >
                    <Icon className="w-5 h-5" strokeWidth={2} />
                  </motion.div>
                  <span
                    className={cn(
                      "mt-1 text-[10px] font-bold tracking-tight",
                      item.isActive
                        ? "text-[#0D9488] dark:text-[#14B8A6]"
                        : "text-slate-600 dark:text-slate-400"
                    )}
                  >
                    {item.label}
                  </span>
                </Link>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                className="relative flex flex-col items-center justify-center py-1.5 rounded-xl focus:outline-none"
              >
                {item.isActive && (
                  <motion.span
                    layoutId="mobile-bottom-nav-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-xl bg-[#F0FDFA] dark:bg-[#14B8A6]/15"
                  />
                )}
                <motion.div
                  whileTap={{ scale: 0.9 }}
                  className="relative z-10 flex flex-col items-center"
                >
                  <Icon
                    className={cn(
                      "w-5 h-5 transition-colors",
                      item.isActive
                        ? "text-[#0D9488] dark:text-[#14B8A6]"
                        : "text-slate-500 dark:text-slate-400"
                    )}
                    strokeWidth={item.isActive ? 2.1 : 1.75}
                  />
                  <span
                    className={cn(
                      "mt-0.5 text-[10px] font-semibold tracking-tight transition-colors",
                      item.isActive
                        ? "text-[#0D9488] dark:text-[#14B8A6]"
                        : "text-slate-500 dark:text-slate-400"
                    )}
                  >
                    {item.label}
                  </span>
                </motion.div>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
