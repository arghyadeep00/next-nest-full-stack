"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  IconHome,
  IconAlertTriangle,
  IconBuilding,
  IconUsers,
  IconUser,
  IconPackage,
  IconFlask,
  IconTag,
  IconTruck,
  IconFileText,
  IconShield,
  IconCreditCard,
  IconChartBar,
  IconSettings,
  IconLogout2,
  IconUserShield 
} from "@tabler/icons-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { api } from "@/lib/api/client";

const menuItems = [
  { name: "Home", path: "/super-admin/home", icon: IconHome },
  {
    name: "Exceptions",
    path: "/super-admin/exceptions",
    icon: IconAlertTriangle,
  },
  { name: "Clinics", path: "/super-admin/clinics", icon: IconBuilding },
  { name: "Providers", path: "/super-admin/providers", icon: IconUser },
  {
    name: "Provider groups",
    path: "/super-admin/provider-groups",
    icon: IconUsers,
  },
  { name: "Patients", path: "/super-admin/patients", icon: IconUsers },
  { name: "Orders", path: "/super-admin/orders", icon: IconPackage },
  { name: "Labs", path: "/super-admin/labs", icon: IconFlask },
  {
    name: "Catalogue & pricing",
    path: "/super-admin/catalogue",
    icon: IconTag,
  },
  {
    name: "Pharmacies & routing",
    path: "/super-admin/pharmacies",
    icon: IconTruck,
  },
  { name: "Forms & consents", path: "/super-admin/forms", icon: IconFileText },
  { name: "Screening rules", path: "/super-admin/screening", icon: IconShield },
  { name: "Billing", path: "/super-admin/billing", icon: IconCreditCard },
  { name: "Reports", path: "/super-admin/reports", icon: IconChartBar },
  { name: "Create Admin", path: "/super-admin/create-admin", icon: IconUserShield  },
  { name: "Settings", path: "/super-admin/settings", icon: IconSettings },
];

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  async function handleLogout() {
    if (isLoggingOut) return;

    setIsLoggingOut(true);
    try {
      await api.post("/admin/auth/logout");
    } finally {
      router.replace("/super-admin/login");
      router.refresh();
    }
  }

  return (
    <aside className="hidden md:flex w-58 shrink-0 flex-col border-r border-gray-200 bg-white">
      {/* Logo */}
      <div className="flex h-16.25 items-center border-b px-4">
        <h2 className="text-lg font-bold text-[#192c3c]">
          INSPIRELY<span className="text-red-600">MD</span>
        </h2>
      </div>

      {/* Admin Profile */}
      <div className="m-3 rounded-lg border bg-gray-50 p-3">
        <p className="font-semibold text-sm">InspirelyMD</p>
        <p className="text-xs text-gray-500">Platform admin</p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-2 py-2">
        {menuItems.map((item, index) => {
          const Icon = item.icon;

          const active =
            pathname === item.path || pathname.startsWith(`${item.path}/`);

          return (
            <Link
              key={item.path}
              href={item.path}
              className={`mb-1 flex items-center gap-3 rounded-md px-3 py-2 text-sm transition ${
                active
                  ? "bg-[#e9edf5] font-semibold text-[#192c3c]"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              <Icon size={18} stroke={1.8} />
              {item.name}
            </Link>
          );
        })}
      </nav>

      {/* Bottom Profile */}
      <div className="border-t p-4">
        <button
          type="button"
          onClick={handleLogout}
          disabled={isLoggingOut}
          className="flex w-full items-center gap-3 rounded-md text-left disabled:cursor-not-allowed disabled:opacity-60"
        >
          <p className="text-xs text-gray-500">
            <IconLogout2 />
          </p>
          <p className="text-xs text-gray-500">
            {isLoggingOut ? "Logging out..." : "Logout"}
          </p>
        </button>
      </div>
    </aside>
  );
}
