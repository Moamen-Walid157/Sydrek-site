import {
  Files,
  Globe,
  GraduationCap,
  LayoutDashboard,
  PanelsTopLeft,
  Plus,
  Search,
  Smartphone,
  Sparkles,
  Users,
  Workflow,
  type LucideIcon,
} from "lucide-react";

export const serviceIcons = {
  globe: Globe,
  panels: PanelsTopLeft,
  users: Users,
  workflow: Workflow,
  dashboard: LayoutDashboard,
  search: Search,
  spark: Sparkles,
  learn: GraduationCap,
  files: Files,
  phone: Smartphone,
  more: Plus,
} as const satisfies Record<string, LucideIcon>;

export const systemIcons: Record<string, LucideIcon> = {
  websites: Globe,
  landing: PanelsTopLeft,
  crm: Users,
  erp: Workflow,
  dashboards: LayoutDashboard,
  seo: Search,
  ai: Sparkles,
  lms: GraduationCap,
  cms: Files,
  mobile: Smartphone,
  more: Plus,
};
