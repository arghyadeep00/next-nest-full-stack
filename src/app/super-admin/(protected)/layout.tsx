import SessionGuard from "@/components/auth/SessionGuard";
import Header from "@/components/dashboard/Header";
import Sidebar from "@/components/dashboard/Sidebar";
import React from "react";

const DashboardLayout = ({
  children,
}: Readonly<{ children: React.ReactNode }>) => {
  return (
    <SessionGuard>
      <div className="flex min-h-screen bg-[#F7F8FA]">
        <Sidebar />
        <div className="flex min-w-0 flex-1 flex-col">
          <Header />
          <main className="flex-1 p-5 md:p-6">{children}</main>
        </div>
      </div>
    </SessionGuard>
  );
};

export default DashboardLayout;
