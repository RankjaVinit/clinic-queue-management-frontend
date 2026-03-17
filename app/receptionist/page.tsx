"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function ReceptionistRoot() {
  const router = useRouter();
  useEffect(() => {
    router.replace("/receptionist/queue");
  }, [router]);
  return null;
}
