"use client";

import {
  BarChart3,
  Users,
  ShieldCheck,
  Building2,
  CalendarCheck,
  Receipt,
} from "lucide-react";
import { RoleGuard } from "@/components/RoleGuard";
import { DashboardSidebar } from "@/components/DashboardSidebar";

const ADMIN_LINKS = [
  { label: "Overview Analytics", href: "/dashboard/admin", icon: BarChart3 },
  { label: "Doctor Verification", href: "/dashboard/admin/doctors", icon: ShieldCheck },
  { label: "All Users", href: "/dashboard/admin/users", icon: Users },
  { label: "Departments", href: "/dashboard/admin/departments", icon: Building2 },
  { label: "All Bookings", href: "/dashboard/admin/bookings", icon: CalendarCheck },
  { label: "Transaction Audit", href: "/dashboard/admin/transactions", icon: Receipt },
];

export default function AdminDashboardLayout({ children }) {
  return (
    <RoleGuard allowedRoles={["ADMIN"]}>
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 flex-1">
        <div className="flex flex-col lg:flex-row gap-6">
          <DashboardSidebar
            title="Admin Governance"
            subtitle="AuraCare Platform"
            links={ADMIN_LINKS}
          />
          <div className="flex-1 min-w-0">{children}</div>
        </div>
      </div>
    </RoleGuard>
  );
}
