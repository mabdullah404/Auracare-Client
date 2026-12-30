"use client";

import { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useSession } from "@/lib/auth-client";
import { getDashboardPath } from "@/lib/utils";
import { Loader2 } from "lucide-react";

/**
 * Strict Route Protection & Session Persistence Guard
 * Prevents /login flash during session hydration and redirects unauthorized roles cleanly.
 */
export function RoleGuard({ allowedRoles = [], children }) {
  const router = useRouter();
  const pathname = usePathname();
  const { data: session, isPending } = useSession();

  const normalizedAllowed = allowedRoles.map((r) => String(r).toUpperCase());
  const userRole = String(session?.user?.role || "USER").toUpperCase();

  useEffect(() => {
    if (isPending) return;

    if (!session || !session.user) {
      const dest = pathname || "/";
      router.replace(`/login?redirectTo=${encodeURIComponent(dest)}`);
      return;
    }

    if (session.user.isSuspended || session.user.isBlocked) {
      router.replace("/login?error=suspended");
      return;
    }

    if (normalizedAllowed.length > 0 && !normalizedAllowed.includes(userRole)) {
      router.replace(getDashboardPath(userRole));
    }
  }, [session, isPending, pathname, router, userRole, normalizedAllowed.join(",")]);

  if (isPending) {
    return (
      <div className="min-h-[65vh] flex flex-col items-center justify-center gap-3">
        <Loader2 className="w-8 h-8 animate-spin text-[#0D9488] dark:text-[#14B8A6]" strokeWidth={1.75} />
        <p className="text-sm text-slate-500 dark:text-slate-400">Verifying clinical session...</p>
      </div>
    );
  }

  if (!session || !session.user) {
    return (
      <div className="min-h-[65vh] flex items-center justify-center">
        <Loader2 className="w-7 h-7 animate-spin text-[#0D9488]" strokeWidth={1.75} />
      </div>
    );
  }

  if (normalizedAllowed.length > 0 && !normalizedAllowed.includes(userRole)) {
    return (
      <div className="min-h-[65vh] flex items-center justify-center">
        <Loader2 className="w-7 h-7 animate-spin text-[#0D9488]" strokeWidth={1.75} />
      </div>
    );
  }

  return children;
}
