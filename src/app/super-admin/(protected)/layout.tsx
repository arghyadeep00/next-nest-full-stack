import SessionGuard from "@/components/super-admin/auth/SessionGuard";
import Header from "@/components/super-admin/dashboard/Header";
import Sidebar from "@/components/super-admin/dashboard/Sidebar";
import React from "react";

const DashboardLayout = ({
  children,
}: Readonly<{ children: React.ReactNode }>) => {
  return (
    <>
      <SessionGuard />
      <div className="flex min-h-screen bg-background">
        <Sidebar />
        <div className="flex min-w-0 flex-1 flex-col">
          <Header />
          <main className="flex-1 p-5 md:p-6">{children}</main>
        </div>
      </div>
    </>
  );
};

export default DashboardLayout;
