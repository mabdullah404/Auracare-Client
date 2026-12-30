"use client";

import { BarChart3, CalendarClock, Users, FileBadge } from "lucide-react";
import { RoleGuard } from "@/components/RoleGuard";
import { DashboardSidebar } from "@/components/DashboardSidebar";

const OPERATOR_LINKS = [
  { label: "Analytics & Earnings", href: "/dashboard/operator", icon: BarChart3 },
  { label: "Schedule & Slots", href: "/dashboard/operator/slots", icon: CalendarClock },
  { label: "My Patients Queue", href: "/dashboard/operator/patients", icon: Users },
  { label: "Credentials & Docs", href: "/dashboard/operator/credentials", icon: FileBadge },
];

export default function OperatorDashboardLayout({ children }) {
  return (
    <RoleGuard allowedRoles={["OPERATOR", "ADMIN"]}>
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 flex-1">
        <div className="flex flex-col lg:flex-row gap-6">
          <DashboardSidebar
            title="Specialist Portal"
            subtitle="AuraCare Clinical"
            links={OPERATOR_LINKS}
          />
          <div className="flex-1 min-w-0">{children}</div>
        </div>
      </div>
    </RoleGuard>
  );
}
