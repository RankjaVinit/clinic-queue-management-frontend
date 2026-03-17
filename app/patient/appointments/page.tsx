"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeaderCell,
} from "@/components/ui/Table";
import TableRow from "@/components/ui/TableRow";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { fetchAppointmentsThunk } from "@/store/slices/patientSlice";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function MyAppointmentsPage() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const { appointments, isAppointmentsLoading, appointmentsError } =
    useAppSelector((s) => s.patient);

  useEffect(() => {
    void dispatch(fetchAppointmentsThunk());
  }, [dispatch]);

  const getStatusBadge = (status: string) => {
    const statusClass: Record<string, string> = {
      scheduled: "bg-blue-100 text-blue-700",
      waiting: "bg-amber-100 text-amber-700",
      queued: "bg-amber-100 text-amber-700",
      completed: "bg-green-100 text-green-700",
      cancelled: "bg-red-100 text-red-700",
    };
    return statusClass[status] || "bg-gray-100 text-gray-700";
  };

  const formatDate = (value?: string) => {
    if (!value) return "-";
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return value;
    return date.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold text-teal-700">My Appointments</h1>

      <div className="rounded-xl bg-white shadow-sm">
        {isAppointmentsLoading ? (
          <div className="p-8 text-center text-gray-600">
            Loading appointments...
          </div>
        ) : appointmentsError ? (
          <div className="p-8 text-center text-red-600">
            {appointmentsError}
          </div>
        ) : appointments.length === 0 ? (
          <div className="p-8 text-center text-gray-600">
            No appointments found. Book one to get started!
          </div>
        ) : (
          <Table>
            <TableHead>
              <TableRow>
                <TableHeaderCell>Date</TableHeaderCell>
                <TableHeaderCell>Time</TableHeaderCell>
                <TableHeaderCell>Token</TableHeaderCell>
                <TableHeaderCell>Status</TableHeaderCell>
                <TableHeaderCell>Actions</TableHeaderCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {appointments.map((appointment) => (
                <TableRow key={appointment.id}>
                  <TableCell>
                    {formatDate(appointment.appointmentDate)}
                  </TableCell>
                  <TableCell>{appointment.timeSlot || "-"}</TableCell>
                  <TableCell>
                    {appointment.queueEntry?.tokenNumber ?? "-"}
                  </TableCell>
                  <TableCell>
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ${getStatusBadge(
                        appointment.queueEntry?.status || appointment.status,
                      )}`}
                    >
                      {appointment.queueEntry?.status || appointment.status}
                    </span>
                  </TableCell>
                  <TableCell>
                    <button
                      onClick={() =>
                        router.push(`/patient/appointments/${appointment.id}`)
                      }
                      className="rounded-lg bg-teal-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-teal-700"
                    >
                      Medicines & report
                    </button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </div>
    </div>
  );
}
