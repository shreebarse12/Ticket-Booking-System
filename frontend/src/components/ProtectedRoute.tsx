"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function ProtectedRoute({
  children,
  adminOnly = false,
}: {
  children: React.ReactNode;
  adminOnly?: boolean;
}) {
  const router = useRouter();
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const userJSON = localStorage.getItem("user");

    if (!token || !userJSON) {
      router.replace("/login");
      return;
    }

    const user = JSON.parse(userJSON);

    // If admin page & user not admin → redirect
    if (adminOnly && !user.is_admin) {
      router.replace("/");
      return;
    }

    setAllowed(true);
  }, []);

  if (!allowed) return null;

  return <>{children}</>;
}
