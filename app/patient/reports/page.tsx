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
import { fetchReportsThunk } from "@/store/slices/patientSlice";
import { useEffect } from "react";

export default function MyReportsPage() {
  const dispatch = useAppDispatch();
  const { reports, isReportsLoading, reportsError } = useAppSelector(
    (s) => s.patient,
  );

  useEffect(() => {
    void dispatch(fetchReportsThunk());
  }, [dispatch]);

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold text-teal-700">My Reports</h1>

      <div className="rounded-xl bg-white shadow-sm">
        {isReportsLoading ? (
          <div className="p-8 text-center text-gray-600">
            Loading reports...
          </div>
        ) : reportsError ? (
          <div className="p-8 text-center text-red-600">{reportsError}</div>
        ) : reports.length === 0 ? (
          <div className="p-8 text-center text-gray-600">No reports found.</div>
        ) : (
          <div className="space-y-4 p-6">
            {reports.map((report) => (
              <div
                key={report.id}
                className="rounded-lg border border-gray-200 p-4"
              >
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="font-semibold text-gray-900">
                    {report.doctorName}
                  </h3>
                  <span className="text-sm text-gray-500">{report.date}</span>
                </div>
                <div className="mb-2">
                  <div className="text-sm font-medium text-gray-700">
                    Diagnosis:
                  </div>
                  <p className="text-sm text-gray-600">{report.diagnosis}</p>
                </div>
                <div>
                  <div className="text-sm font-medium text-gray-700">
                    Notes:
                  </div>
                  <p className="text-sm text-gray-600">{report.notes}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
