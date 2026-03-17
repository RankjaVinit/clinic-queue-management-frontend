"use client";

import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { fetchQueueThunk } from "@/store/slices/receptionistSlice";
import { useEffect, useState } from "react";

export default function TvDisplayPage() {
  const dispatch = useAppDispatch();
  const { queue, isQueueLoading, queueError } = useAppSelector(
    (s) => s.receptionist,
  );

  const today = new Date().toISOString().split("T")[0];
  const [date, setDate] = useState(today);

  useEffect(() => {
    void dispatch(fetchQueueThunk(date));
  }, [dispatch, date]);

  // Only show waiting / in-progress entries on the TV view
  const visibleQueue = queue.filter(
    (e) => e.status === "waiting" || e.status === "in_progress",
  );

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold text-teal-700">TV display – Queue</h1>

      <div className="rounded-xl bg-white p-6 shadow-sm">
        {/* Date picker row */}
        <div className="mb-6 flex items-center gap-4">
          <span className="text-sm font-medium text-gray-700">Date</span>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
          />
        </div>

        {isQueueLoading ? (
          <p className="text-sm text-gray-600">Loading...</p>
        ) : queueError ? (
          <p className="text-sm text-red-600">{queueError}</p>
        ) : visibleQueue.length === 0 ? (
          <p className="text-sm text-gray-600">No patients in queue.</p>
        ) : (
          <div className="space-y-3">
            {visibleQueue.map((entry) => (
              <div key={entry.id} className="flex items-center gap-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-teal-600 text-base font-bold text-white">
                  {entry.tokenNumber}
                </span>
                <span className="text-base font-medium text-gray-900">
                  {entry.appointment?.patient?.name || entry.patientName || "-"}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
