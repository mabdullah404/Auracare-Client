"use client";

import { CalendarCheck, CreditCard, Bookmark, Sparkles } from "lucide-react";
import { RoleGuard } from "@/components/RoleGuard";
import { DashboardSidebar } from "@/components/DashboardSidebar";

const PATIENT_LINKS = [
  { label: "My Appointments", href: "/dashboard/patient", icon: CalendarCheck },
  { label: "Payment History", href: "/dashboard/patient/payments", icon: CreditCard },
  { label: "Saved Specialists", href: "/dashboard/patient/saved", icon: Bookmark },
  { label: "AI Health Assistant", href: "/ai-assistant", icon: Sparkles },
];

export default function PatientDashboardLayout({ children }) {
  return (
    <RoleGuard allowedRoles={["USER", "ADMIN"]}>
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 flex-1">
        <div className="flex flex-col lg:flex-row gap-6">
          <DashboardSidebar
            title="Patient Portal"
            subtitle="AuraCare Health"
            links={PATIENT_LINKS}
          />
          <div className="flex-1 min-w-0">{children}</div>
        </div>
      </div>
    </RoleGuard>
  );
}
