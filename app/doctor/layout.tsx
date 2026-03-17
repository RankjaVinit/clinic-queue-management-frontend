"use client";

import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { clearUser } from "@/store/slices/userSlice";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";

export default function DoctorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isAuthenticated, user } = useAppSelector((s) => s.user);
  const dispatch = useAppDispatch();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!isAuthenticated || user?.role !== "doctor") {
      router.replace("/login");
    }
  }, [isAuthenticated, user, router]);

  const handleLogout = () => {
    dispatch(clearUser());
    router.replace("/login");
  };

  if (!isAuthenticated || user?.role !== "doctor") return null;

  const navItems = [
    { label: "Today's Queue", href: "/doctor/queue" },
    { label: "Add Prescription", href: "/doctor/prescription" },
    { label: "Add Report", href: "/doctor/report" },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-teal-700 text-white">
        <div className="flex items-center justify-between px-6 py-3">
          <div className="flex items-center gap-3">
            <span className="text-lg font-bold">Clinic Queue</span>
            <span className="text-sm text-teal-200">{user.clinicName}</span>
            <span className="rounded bg-teal-900/40 px-2 py-0.5 text-xs text-teal-100">
              {user.role}
            </span>
          </div>

          <div className="flex items-center gap-6">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium transition hover:text-white ${
                  pathname === item.href ? "text-white" : "text-teal-200"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <button
              onClick={handleLogout}
              className="rounded-lg border border-teal-500 px-3 py-1.5 text-sm font-medium transition hover:bg-teal-600"
            >
              Logout
            </button>
          </div>
        </div>
      </nav>

      <main className="mx-auto max-w-6xl px-6 py-8">{children}</main>
    </div>
  );
}
