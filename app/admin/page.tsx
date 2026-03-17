"use client";

import { fetchClinicThunk } from "@/store/slices/adminSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { useEffect } from "react";

export default function AdminClinicPage() {
  const dispatch = useAppDispatch();
  const user = useAppSelector((s) => s.user.user);
  const { clinic, isClinicLoading, clinicError } = useAppSelector(
    (s) => s.admin,
  );

  useEffect(() => {
    void dispatch(fetchClinicThunk());
  }, [dispatch]);

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold text-teal-700">My Clinic</h1>

      {isClinicLoading && (
        <div className="rounded-xl bg-white p-6 shadow-sm">
          <p className="text-sm text-gray-400">Loading clinic info...</p>
        </div>
      )}

      {clinicError && (
        <div className="rounded-xl bg-red-50 p-6">
          <p className="text-sm text-red-600">{clinicError}</p>
        </div>
      )}

      {clinic && (
        <div className="rounded-xl bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-gray-800">{clinic.name}</h2>

          <div className="mt-4 flex items-center gap-2">
            <span className="text-sm font-medium text-gray-600">
              Clinic code:
            </span>
            <span className="rounded bg-blue-100 px-2 py-0.5 font-mono text-sm text-blue-700">
              {clinic.code}
            </span>
          </div>

          <p className="mt-4 text-sm text-gray-700 flex flex-col gap-2 sm:flex-row">
            <div>
              <span className="font-medium">Users:</span>{" "}
              {clinic.userCount ?? "—"}
            </div>
            <div>
              <span className="font-medium">Appointments:</span>{" "}
              {clinic.appointmentCount ?? "—"}
            </div>
          </p>
        </div>
      )}
    </div>
  );
}
