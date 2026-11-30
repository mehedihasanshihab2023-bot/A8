"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/components/auth-provider";
import { LoadingState } from "@/components/ui/spinner";

export function RequireAuth({
  children,
  label = "Checking your session…",
}: {
  children: React.ReactNode;
  label?: string;
}) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!loading && !user) {
      router.replace(`/login?next=${encodeURIComponent(pathname)}`);
    }
  }, [loading, pathname, router, user]);

  if (loading || !user) {
    return <LoadingState label={label} />;
  }

  return <>{children}</>;
}
