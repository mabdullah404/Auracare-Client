"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Menu,
  X,
  LayoutDashboard,
  CalendarCheck,
  User,
  LogOut,
  ChevronDown,
  Sparkles,
  Home,
  Stethoscope,
  Building2,
  ListChecks,
  Info,
  PhoneCall,
} from "lucide-react";
import { toast } from "sonner";
import { useSession, signOut } from "@/lib/auth-client";
import { AuraCareLogo } from "@/components/AuraCareLogo";
import { ThemeToggle } from "@/components/ThemeToggle";
import { cn, getDashboardPath, getRoleLabel } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Home", href: "/", icon: Home },
  { label: "Find Specialists", href: "/specialists", icon: Stethoscope },
  { label: "Clinics & Departments", href: "/departments", icon: Building2 },
  { label: "How It Works", href: "/#how-it-works", icon: ListChecks },
  { label: "AI Health Assistant", href: "/ai-assistant", icon: Sparkles, highlight: true },
];

const EXTRA_MOBILE_LINKS = [
  { label: "About Us", href: "/about", icon: Info },
  { label: "Contact & Support", href: "/contact", icon: PhoneCall },
];

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session, isPending } = useSession();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const user = session?.user;
  const role = String(user?.role || "USER").toUpperCase();
  const dashboardHref = getDashboardPath(role);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setDropdownOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const handleLogout = async () => {
    try {
      await signOut();
      setMobileOpen(false);
      toast.success("Signed out safely from AuraCare.");
      router.push("/");
      router.refresh();
    } catch {
      toast.error("Failed to sign out. Please try again.");
    }
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-slate-200/80 dark:border-slate-800/80 bg-white/85 dark:bg-[#0B1120]/85 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <Link href="/" className="shrink-0 focus:outline-none">
            <AuraCareLogo size={32} />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : !link.href.startsWith("/#") && pathname.startsWith(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "px-3.5 py-2 rounded-lg text-sm font-medium transition-colors inline-flex items-center gap-1.5",
                    isActive
                      ? "bg-[#F0FDFA] dark:bg-[#14B8A6]/15 text-[#0D9488] dark:text-[#14B8A6]"
                      : "text-slate-600 dark:text-slate-300 hover:text-[#0D9488] dark:hover:text-[#14B8A6] hover:bg-slate-50 dark:hover:bg-slate-800/60"
                  )}
                >
                  {link.highlight && (
                    <Sparkles className="w-3.5 h-3.5 text-[#0D9488] dark:text-[#14B8A6]" strokeWidth={1.75} />
                  )}
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2.5">
            <ThemeToggle />

            {isPending ? (
              <div className="hidden sm:block w-24 h-9 rounded-lg bg-slate-100 dark:bg-slate-800 animate-pulse" />
            ) : user ? (
              <div className="relative hidden sm:block" ref={dropdownRef}>
                <button
                  type="button"
                  onClick={() => setDropdownOpen((v) => !v)}
                  className="inline-flex items-center gap-2.5 pl-1.5 pr-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] hover:border-[#0D9488] transition-colors cursor-pointer"
                >
                  {user.image ? (
                    <img
                      src={user.image}
                      alt={user.name || "User"}
                      className="w-7 h-7 rounded-lg object-cover border border-slate-200 dark:border-slate-700"
                    />
                  ) : (
                    <div className="w-7 h-7 rounded-lg bg-[#F0FDFA] dark:bg-[#14B8A6]/15 text-[#0D9488] dark:text-[#14B8A6] flex items-center justify-center text-xs font-bold">
                      {(user.name || "U").charAt(0).toUpperCase()}
                    </div>
                  )}
                  <div className="text-left leading-tight">
                    <div className="text-xs font-semibold text-slate-900 dark:text-white max-w-[110px] truncate">
                      {user.name}
                    </div>
                    <div className="text-[10px] font-semibold tracking-wider text-[#0D9488] dark:text-[#14B8A6]">
                      {getRoleLabel(role)}
                    </div>
                  </div>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-400" strokeWidth={1.75} />
                </button>

                <AnimatePresence>
                  {dropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.97 }}
                      transition={{ duration: 0.16 }}
                      className="absolute right-0 mt-2 w-60 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] shadow-xl p-2 z-50"
                    >
                      <div className="px-3 py-2 border-b border-slate-100 dark:border-slate-800 mb-1">
                        <p className="text-sm font-semibold text-slate-900 dark:text-white truncate">
                          {user.name}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                          {user.email}
                        </p>
                      </div>

                      <Link
                        href={dashboardHref}
                        className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm text-slate-700 dark:text-slate-200 hover:bg-[#F0FDFA] dark:hover:bg-[#14B8A6]/10 hover:text-[#0D9488] dark:hover:text-[#14B8A6] transition-colors"
                      >
                        <LayoutDashboard className="w-4 h-4" strokeWidth={1.75} />
                        {role === "ADMIN"
                          ? "Admin Dashboard"
                          : role === "OPERATOR"
                          ? "Specialist Dashboard"
                          : "Patient Dashboard"}
                      </Link>

                      {role === "USER" && (
                        <Link
                          href="/dashboard/patient/appointments"
                          className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm text-slate-700 dark:text-slate-200 hover:bg-[#F0FDFA] dark:hover:bg-[#14B8A6]/10 hover:text-[#0D9488] dark:hover:text-[#14B8A6] transition-colors"
                        >
                          <CalendarCheck className="w-4 h-4" strokeWidth={1.75} />
                          My Appointments
                        </Link>
                      )}

                      {role === "OPERATOR" && (
                        <Link
                          href="/dashboard/operator/patients"
                          className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm text-slate-700 dark:text-slate-200 hover:bg-[#F0FDFA] dark:hover:bg-[#14B8A6]/10 hover:text-[#0D9488] dark:hover:text-[#14B8A6] transition-colors"
                        >
                          <CalendarCheck className="w-4 h-4" strokeWidth={1.75} />
                          Schedule Queue
                        </Link>
                      )}

                      <Link
                        href="/profile"
                        className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm text-slate-700 dark:text-slate-200 hover:bg-[#F0FDFA] dark:hover:bg-[#14B8A6]/10 hover:text-[#0D9488] dark:hover:text-[#14B8A6] transition-colors"
                      >
                        <User className="w-4 h-4" strokeWidth={1.75} />
                        Profile Settings
                      </Link>

                      <div className="my-1 border-t border-slate-100 dark:border-slate-800" />

                      <button
                        type="button"
                        onClick={handleLogout}
                        className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors cursor-pointer"
                      >
                        <LogOut className="w-4 h-4" strokeWidth={1.75} />
                        Logout
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <div className="hidden sm:flex items-center gap-2">
                <Link
                  href="/login"
                  className="px-4 py-2 rounded-xl text-sm font-medium text-slate-700 dark:text-slate-200 hover:text-[#0D9488] dark:hover:text-[#14B8A6] hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors"
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  className="px-4 py-2 rounded-xl text-sm font-semibold bg-[#0D9488] hover:bg-[#0F766E] text-white shadow-xs transition-colors"
                >
                  Register
                </Link>
              </div>
            )}

            {/* Mobile Hamburger Button */}
            <motion.button
              whileTap={{ scale: 0.92 }}
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:border-[#0D9488] hover:text-[#0D9488] transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" strokeWidth={1.75} />
            </motion.button>
          </div>
        </div>
      </header>

      {/* Smooth Right-Side Slide-Over Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-[60] lg:hidden flex justify-end">
            {/* Frosted Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs"
            />

            {/* Right Slide-Over Panel */}
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 360, damping: 36 }}
              className="relative z-10 w-[82vw] max-w-xs h-full bg-white dark:bg-[#0B1120] border-l border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col"
            >
              {/* Drawer Header */}
              <div className="px-5 h-16 border-b border-slate-100 dark:border-slate-800/80 flex items-center justify-between shrink-0">
                <AuraCareLogo size={30} />
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="w-9 h-9 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-500 hover:text-slate-900 dark:hover:text-white hover:border-[#0D9488] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" strokeWidth={1.75} />
                </motion.button>
              </div>

              {/* Scrollable Body */}
              <div className="flex-1 overflow-y-auto px-4 py-5 space-y-5">
                {/* User Profile Card */}
                {user && (
                  <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-[#F0FDFA] dark:bg-[#14B8A6]/12 border border-[#0D9488]/20">
                    {user.image ? (
                      <img
                        src={user.image}
                        alt={user.name || "User"}
                        className="w-10 h-10 rounded-xl object-cover border border-[#0D9488]/30 shrink-0"
                      />
                    ) : (
                      <div className="w-10 h-10 rounded-xl bg-[#0D9488] text-white flex items-center justify-center font-bold text-sm shrink-0">
                        {(user.name || "U").charAt(0).toUpperCase()}
                      </div>
                    )}
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-bold text-slate-900 dark:text-white truncate">
                        {user.name}
                      </p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                        {user.email}
                      </p>
                      <span className="mt-1 inline-block text-[10px] font-bold tracking-wider px-2 py-0.5 rounded-full bg-white dark:bg-slate-900 text-[#0D9488] dark:text-[#14B8A6] border border-[#0D9488]/25">
                        {getRoleLabel(role)}
                      </span>
                    </div>
                  </div>
                )}

                {/* Primary Navigation Links */}
                <div className="space-y-1">
                  <p className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                    Navigation
                  </p>
                  {[...NAV_LINKS, ...EXTRA_MOBILE_LINKS].map((link, idx) => {
                    const Icon = link.icon;
                    const isActive =
                      link.href === "/"
                        ? pathname === "/"
                        : !link.href.startsWith("/#") && pathname.startsWith(link.href);

                    return (
                      <motion.div
                        key={link.href}
                        initial={{ opacity: 0, x: 14 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.03 * idx, duration: 0.2 }}
                      >
                        <Link
                          href={link.href}
                          onClick={() => setMobileOpen(false)}
                          className={cn(
                            "flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors",
                            isActive
                              ? "bg-[#F0FDFA] dark:bg-[#14B8A6]/15 text-[#0D9488] dark:text-[#14B8A6] font-semibold"
                              : "text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/60 hover:text-[#0D9488]"
                          )}
                        >
                          <Icon
                            className={cn(
                              "w-4 h-4 shrink-0",
                              isActive || link.highlight
                                ? "text-[#0D9488] dark:text-[#14B8A6]"
                                : "text-slate-400"
                            )}
                            strokeWidth={1.75}
                          />
                          <span>{link.label}</span>
                        </Link>
                      </motion.div>
                    );
                  })}
                </div>
              </div>

              {/* Pinned Bottom Action Footer */}
              <div className="p-4 border-t border-slate-100 dark:border-slate-800/80 bg-slate-50/70 dark:bg-[#111827]/70 space-y-2 shrink-0">
                {user ? (
                  <>
                    <Link
                      href={dashboardHref}
                      onClick={() => setMobileOpen(false)}
                      className="w-full py-2.5 px-4 rounded-xl text-sm font-semibold bg-[#0D9488] hover:bg-[#0F766E] text-white flex items-center justify-center gap-2 transition-colors"
                    >
                      <LayoutDashboard className="w-4 h-4" strokeWidth={1.75} />
                      Go to Dashboard
                    </Link>
                    <div className="grid grid-cols-2 gap-2">
                      <Link
                        href="/profile"
                        onClick={() => setMobileOpen(false)}
                        className="py-2 px-3 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 flex items-center justify-center gap-1.5"
                      >
                        <User className="w-3.5 h-3.5 text-[#0D9488]" /> Profile
                      </Link>
                      <button
                        type="button"
                        onClick={handleLogout}
                        className="py-2 px-3 rounded-xl text-xs font-semibold text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-900/50 bg-white dark:bg-slate-900 flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <LogOut className="w-3.5 h-3.5" /> Logout
                      </button>
                    </div>
                  </>
                ) : (
                  <div className="grid grid-cols-2 gap-2">
                    <Link
                      href="/login"
                      onClick={() => setMobileOpen(false)}
                      className="py-2.5 px-4 rounded-xl text-sm font-semibold border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 text-center"
                    >
                      Login
                    </Link>
                    <Link
                      href="/register"
                      onClick={() => setMobileOpen(false)}
                      className="py-2.5 px-4 rounded-xl text-sm font-semibold bg-[#0D9488] hover:bg-[#0F766E] text-white text-center"
                    >
                      Register
                    </Link>
                  </div>
                )}
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
