"use client";

import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { clearUser } from "@/store/slices/userSlice";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";

export default function PatientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isAuthenticated, user } = useAppSelector((s) => s.user);
  const dispatch = useAppDispatch();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!isAuthenticated || user?.role !== "patient") {
      router.replace("/login");
    }
  }, [isAuthenticated, user, router]);

  const handleLogout = () => {
    dispatch(clearUser());
    router.replace("/login");
  };

  if (!isAuthenticated || user?.role !== "patient") return null;

  const navItems = [
    { label: "Dashboard", href: "/patient" },
    { label: "Book Appointment", href: "/patient/appointments/book" },
    { label: "My Appointments", href: "/patient/appointments" },
    { label: "My Prescriptions", href: "/patient/prescriptions" },
    { label: "My Reports", href: "/patient/reports" },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="bg-teal-700 text-white ">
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
              className="rounded bg-teal-900/40 px-3 py-1.5 text-sm font-medium transition hover:bg-teal-900/60"
            >
              Logout
            </button>
          </div>
        </div>
      </nav>

      {/* Content */}
      <main className="mx-auto max-w-6xl px-6 py-8">{children}</main>
    </div>
  );
}
