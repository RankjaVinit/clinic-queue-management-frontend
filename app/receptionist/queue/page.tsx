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
import {
  fetchQueueThunk,
  updateQueueStatusThunk,
} from "@/store/slices/receptionistSlice";
import { useEffect, useState } from "react";

const statusBadgeClass: Record<string, string> = {
  waiting: "bg-amber-100 text-amber-700",
  in_progress: "bg-blue-100 text-blue-700",
  done: "bg-green-100 text-green-700",
  skipped: "bg-gray-100 text-gray-500",
};

const formatStatus = (status: string) => status.replace(/[_-]/g, " ");

export default function ReceptionistQueuePage() {
  const dispatch = useAppDispatch();
  const { queue, isQueueLoading, queueError, updatingIds, updateError } =
    useAppSelector((s) => s.receptionist);

  const today = new Date().toISOString().split("T")[0];
  const [date, setDate] = useState(today);

  useEffect(() => {
    void dispatch(fetchQueueThunk(date));
  }, [dispatch, date]);

  const updateStatus = (
    id: number,
    status: "in-progress" | "done" | "skipped",
  ) => {
    void dispatch(updateQueueStatusThunk({ id, status }));
  };

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold text-teal-700">Queue (manage)</h1>

      {/* Date picker */}
      <div className="rounded-xl bg-white p-6 shadow-sm">
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-gray-700">
            Date
          </span>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
          />
        </label>
      </div>

      {updateError && (
        <div className="rounded-lg bg-red-50 p-4 text-sm text-red-600">
          {updateError}
        </div>
      )}

      {/* Queue table */}
      <div className="rounded-xl bg-white shadow-sm">
        {isQueueLoading ? (
          <div className="p-8 text-center text-gray-600">Loading queue...</div>
        ) : queueError ? (
          <div className="p-8 text-center text-red-600">{queueError}</div>
        ) : queue.length === 0 ? (
          <div className="p-8 text-center text-gray-600">
            No queue entries for this date.
          </div>
        ) : (
          <Table>
            <TableHead>
              <TableRow>
                <TableHeaderCell>Token</TableHeaderCell>
                <TableHeaderCell>Patient</TableHeaderCell>
                <TableHeaderCell>Phone</TableHeaderCell>
                <TableHeaderCell>Time slot</TableHeaderCell>
                <TableHeaderCell>Status</TableHeaderCell>
                <TableHeaderCell>Actions</TableHeaderCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {queue.map((entry) => {
                const isUpdating = updatingIds.includes(entry.id);
                const patientName =
                  entry.appointment?.patient?.name || entry.patientName || "-";
                const patientPhone =
                  entry.appointment?.patient?.phone ||
                  entry.patientPhone ||
                  "—";
                const timeSlot =
                  entry.appointment?.timeSlot || entry.timeSlot || "-";

                return (
                  <TableRow key={entry.id}>
                    <TableCell>{entry.tokenNumber}</TableCell>
                    <TableCell>{patientName}</TableCell>
                    <TableCell>{patientPhone}</TableCell>
                    <TableCell>{timeSlot}</TableCell>
                    <TableCell>
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium ${
                          statusBadgeClass[entry.status] ??
                          "bg-gray-100 text-gray-700"
                        }`}
                      >
                        {formatStatus(entry.status)}
                      </span>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        {entry.status === "waiting" && (
                          <>
                            <button
                              disabled={isUpdating}
                              onClick={() =>
                                updateStatus(entry.id, "in-progress")
                              }
                              className="rounded-lg bg-teal-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-teal-700 disabled:opacity-50"
                            >
                              In progress
                            </button>
                            <button
                              disabled={isUpdating}
                              onClick={() => updateStatus(entry.id, "skipped")}
                              className="rounded-lg border border-gray-300 px-3 py-1.5 text-xs font-semibold text-gray-700 transition hover:bg-gray-50 disabled:opacity-50"
                            >
                              Skip
                            </button>
                          </>
                        )}
                        {entry.status === "in_progress" && (
                          <button
                            disabled={isUpdating}
                            onClick={() => updateStatus(entry.id, "done")}
                            className="rounded-lg bg-green-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-green-700 disabled:opacity-50"
                          >
                            Done
                          </button>
                        )}
                        {(entry.status === "done" ||
                          entry.status === "skipped") && (
                          <span className="text-xs text-gray-400">—</span>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        )}
      </div>
    </div>
  );
}
