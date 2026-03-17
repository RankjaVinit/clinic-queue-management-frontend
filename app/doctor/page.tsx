"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function DoctorRoot() {
  const router = useRouter();
  useEffect(() => {
    router.replace("/doctor/queue");
  }, [router]);
  return null;
}
