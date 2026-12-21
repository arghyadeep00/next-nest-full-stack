"use client";

import { api } from "@/lib/api/client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

type SessionGuardProps = Readonly<{
  children: React.ReactNode;
}>;

export default function SessionGuard({ children }: SessionGuardProps) {
  const router = useRouter();
  const [isCheckingSession, setIsCheckingSession] = useState(true);

  useEffect(() => {
    let isCurrent = true;

    async function checkSession() {
      try {
        await api.get("/admin/auth/me");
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
