"use client";
import { useRouter } from "next/navigation";

export default function PatientDashboard() {
  const router = useRouter();

  const dashboardItems = [
    {
      label: "Book Appointment",
      description: "Schedule a new appointment with a doctor",
      href: "/patient/appointments/book",
    },
    {
      label: "My Appointments",
      description: "View all your scheduled appointments",
      href: "/patient/appointments",
    },
    {
      label: "My Prescriptions",
      description: "View prescriptions from your doctors",
      href: "/patient/prescriptions",
    },
    {
      label: "My Reports",
      description: "View medical reports and diagnoses",
      href: "/patient/reports",
    },
  ];

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold text-teal-700">Patient Dashboard</h1>

      {/* Welcome Card */}
      <div className="rounded-xl bg-white p-8 shadow-sm">
        <h2 className="mb-4 text-2xl font-semibold text-gray-900">Welcome</h2>
        <p className="mb-8 text-gray-600">
          Use the menu to book an appointment, view your appointments,
          prescriptions, or medical reports.
        </p>

        {/* Dashboard Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {dashboardItems.map((item) => (
            <button
              key={item.href}
              onClick={() => router.push(item.href)}
              className="group rounded-lg border border-gray-200 bg-white p-6 text-left transition hover:border-teal-300 hover:bg-teal-50"
            >
              <h3 className="font-semibold text-gray-900 group-hover:text-teal-700">
                {item.label}
              </h3>
              <p className="text-sm text-gray-600">{item.description}</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
