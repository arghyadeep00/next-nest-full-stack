
"use client";

import { usePathname } from "next/navigation";
import { Button } from "@mantine/core";

const pageNames: Record<string, string> = {
  "/home": "Home",
  "/clinics": "Clinics",
  "/providers": "Providers",
  "/patients": "Patients",
  "/orders": "Orders",
  "/labs": "Labs",
  "/catalogue": "Catalogue & pricing",
  "/pharmacies": "Pharmacies & routing",
  "/billing": "Billing",
  "/reports": "Reports",
  "/settings": "Settings",
  "/profile": "Profile",
};

export default function Header() {
  const pathname = usePathname();

  const currentPage =
    pageNames[pathname] || "Dashboard";

  return (
    <header className="flex min-h-16.25 flex-wrap items-center justify-between gap-3 border-b border-gray-200 bg-white px-5 md:px-6">

      <div>
        <p className="text-xs text-gray-500">
          Platform admin › {currentPage}
        </p>

        <h1 className="text-xl font-semibold text-[#192c3c]">
          {currentPage}
        </h1>
      </div>

      <div className="flex items-center gap-3">

        <Button
          variant="default"
          color="dark"
          size="sm"
        >
          Notifications
        </Button>

        <Button
          color="dark"
          size="sm"
        >
          + New program
        </Button>

      </div>

    </header>
  );
}
