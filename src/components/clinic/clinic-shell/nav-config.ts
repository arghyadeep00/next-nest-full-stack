import type { ComponentType } from "react";
import {
  IconBell,
  IconBook,
  IconBuildingHospital,
  IconCalendarEvent,
  IconClipboardList,
  IconCreditCard,
  IconFileText,
  IconFlask,
  IconLayoutDashboard,
  IconMessage,
  IconPackage,
  IconPill,
  IconPlugConnected,
  IconRefresh,
  IconReportAnalytics,
  IconSettings,
  IconSpeakerphone,
  IconUsers,
} from "@tabler/icons-react";

export type NavIconProps = {
  className?: string;
  stroke?: number;
};

export type NavItem = {
  label: string;
  href: string;
  icon: ComponentType<NavIconProps>;
  badge?: number;
  badgeTone?: "default" | "danger";
};

export const clinicNavItems: NavItem[] = [
  { label: "Dashboard", href: "/clinic/dashboard", icon: IconLayoutDashboard },
  { label: "Patients", href: "/clinic/patients", icon: IconUsers },
  { label: "Messages", href: "/clinic/messages", icon: IconMessage, badge: 3 },
  { label: "Formulary", href: "/clinic/formulary", icon: IconPill },
  {
    label: "Visits",
    href: "/clinic/visits",
    icon: IconCalendarEvent,
    badge: 6,
  },
  { label: "Products", href: "/clinic/products", icon: IconPackage },
  { label: "Labs", href: "/clinic/labs", icon: IconFlask, badge: 2 },
  { label: "Forms", href: "/clinic/forms", icon: IconClipboardList },
  { label: "Prescriptions", href: "/clinic/prescriptions", icon: IconFileText },
  {
    label: "Integrations",
    href: "/clinic/integrations",
    icon: IconPlugConnected,
  },
  {
    label: "Orders",
    href: "/clinic/orders",
    icon: IconBuildingHospital,
    badge: 4,
    badgeTone: "danger",
  },
  { label: "Subscriptions", href: "/clinic/subscriptions", icon: IconRefresh },
  { label: "Billing", href: "/clinic/billing", icon: IconCreditCard },
  { label: "Reports", href: "/clinic/reports", icon: IconReportAnalytics },
  { label: "Marketing", href: "/clinic/marketing", icon: IconSpeakerphone },
  { label: "Knowledge base", href: "/clinic/knowledge-base", icon: IconBook },
  { label: "Settings", href: "/clinic/settings", icon: IconSettings },
];
