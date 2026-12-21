"use client";

import { api } from "@/lib/api/client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

type SessionGuardProps = Readonly<{
  children: React.ReactNode;
}>;

type PlatformAdminIdentity = {
  type: "ADMIN" | "SUPER_ADMIN";
};

export default function SessionGuard({ children }: SessionGuardProps) {
  const router = useRouter();
  const [isCheckingSession, setIsCheckingSession] = useState(true);

  useEffect(() => {
    let isCurrent = true;

    async function checkSession() {
      try {
        const response = await api.get<PlatformAdminIdentity>("/admin/auth/me");
        if (response.data?.type !== "SUPER_ADMIN") {
          await api.post("/admin/auth/logout");
          throw new Error("Super admin access required");
        }
        if (isCurrent) setIsCheckingSession(false);
      } catch {
        if (isCurrent) {
          router.replace("/super-admin/login");
        }
      }
    }

    void checkSession();

    return () => {
      isCurrent = false;
    };
  }, [router]);

  if (isCheckingSession) return null;

  return children;
}
