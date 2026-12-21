"use client";

import { usePathname } from "next/navigation";

const pageNames: Record<string, string> = {
  "/super-admin/home": "Home",
  "/super-admin/central-account": "Central Account",
  "/super-admin/clinics": "Clinics",
  "/super-admin/providers": "Providers",
  "/super-admin/patients": "Patients",
  "/super-admin/orders": "Orders",
  "/super-admin/labs": "Labs",
  "/super-admin/catalogue": "Catalogue & pricing",
  "/super-admin/pharmacies": "Pharmacies & routing",
  "/super-admin/billing": "Billing",
  "/super-admin/reports": "Reports",
  "/super-admin/settings": "Settings",
  "/super-admin/create-admin": "Admin Management",
};

export default function Header() {
  const pathname = usePathname();

  const currentPage = pageNames[pathname] || "Dashboard";

  return (
    <header className="flex min-h-16.25 flex-wrap items-center justify-between gap-3 border-b border-border bg-surface px-5 md:px-6">
      <div>
        <p className="text-xs text-text-secondary">
          Platform admin › {currentPage}
        </p>
      </div>
    </header>
  );
}
