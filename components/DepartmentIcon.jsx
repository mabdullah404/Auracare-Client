import {
  HeartPulse,
  Brain,
  Baby,
  Sparkles,
  Bone,
  Stethoscope,
  Activity,
  Eye,
  Pill,
  ShieldPlus,
} from "lucide-react";

const ICON_MAP = {
  HeartPulse,
  Brain,
  Baby,
  Sparkles,
  Bone,
  Stethoscope,
  Activity,
  Eye,
  Pill,
  ShieldPlus,
};

export function DepartmentIcon({ name = "Stethoscope", className = "w-5 h-5" }) {
  const Icon = ICON_MAP[name] || Stethoscope;
  return <Icon className={className} strokeWidth={1.75} />;
}
