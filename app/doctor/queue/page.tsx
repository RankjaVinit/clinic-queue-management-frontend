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
import { fetchDoctorQueueThunk } from "@/store/slices/doctorSlice";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

const statusBadgeClass: Record<string, string> = {
  waiting: "bg-amber-100 text-amber-700",
  in_progress: "bg-blue-100 text-blue-700",
  done: "bg-green-100 text-green-700",
  skipped: "bg-gray-100 text-gray-500",
};

export default function DoctorQueuePage() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const { queue, isQueueLoading, queueError } = useAppSelector((s) => s.doctor);

  useEffect(() => {
    void dispatch(fetchDoctorQueueThunk());
  }, [dispatch]);

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold text-teal-700">Today's Queue</h1>

      <div className="rounded-xl bg-white shadow-sm">
        {isQueueLoading ? (
          <div className="p-8 text-center text-gray-600">Loading queue...</div>
        ) : queueError ? (
          <div className="p-8 text-center text-red-600">{queueError}</div>
        ) : queue.length === 0 ? (
          <div className="p-8 text-center text-gray-600">
            No patients in today's queue.
          </div>
        ) : (
          <Table>
            <TableHead>
              <TableRow>
                <TableHeaderCell>Token</TableHeaderCell>
                <TableHeaderCell>Patient</TableHeaderCell>
                <TableHeaderCell>Status</TableHeaderCell>
                <TableHeaderCell>Appointment ID</TableHeaderCell>
                <TableHeaderCell>Actions</TableHeaderCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {queue.map((item) => (
                <TableRow key={item.id}>
                  <TableCell>{item.tokenNumber}</TableCell>
                  <TableCell>{item.patientName}</TableCell>
                  <TableCell>
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ${
                        statusBadgeClass[item.status] ??
                        "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {item.status.replace("_", " ")}
                    </span>
                  </TableCell>
                  <TableCell>{item.appointmentId}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() =>
                          router.push(
                            `/doctor/prescription?appointmentId=${item.appointmentId}`,
                          )
                        }
                        className="rounded-lg bg-teal-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-teal-700"
                      >
                        Add medicine
                      </button>
                      <button
                        onClick={() =>
                          router.push(
                            `/doctor/report?appointmentId=${item.appointmentId}`,
                          )
                        }
                        className="rounded-lg border border-gray-300 px-3 py-1.5 text-xs font-semibold text-gray-700 transition hover:bg-gray-50"
                      >
                        Add report
                      </button>
                    </div>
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
