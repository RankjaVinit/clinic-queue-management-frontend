"use client";

import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { addReportThunk, clearReportStatus } from "@/store/slices/doctorSlice";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";

function AddReportForm() {
  const dispatch = useAppDispatch();
  const searchParams = useSearchParams();

  const { isSavingReport, reportError, reportSuccess } = useAppSelector(
    (s) => s.doctor,
  );

  const [appointmentId, setAppointmentId] = useState(
    searchParams.get("appointmentId") ?? "",
  );
  const [diagnosis, setDiagnosis] = useState("");
  const [testRecommended, setTestRecommended] = useState("");
  const [remarks, setRemarks] = useState("");
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    dispatch(clearReportStatus());
  }, [dispatch]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    dispatch(clearReportStatus());

    const id = Number(appointmentId);
    if (!appointmentId || Number.isNaN(id)) {
      setFormError("Please enter a valid Appointment ID.");
      return;
    }
    if (!diagnosis.trim()) {
      setFormError("Diagnosis is required.");
      return;
    }

    const result = await dispatch(
      addReportThunk({
        appointmentId: id,
        diagnosis: diagnosis.trim(),
        testRecommended: testRecommended.trim() || undefined,
        remarks: remarks.trim() || undefined,
      }),
    );

    if (addReportThunk.fulfilled.match(result)) {
      setDiagnosis("");
      setTestRecommended("");
      setRemarks("");
    }
  };

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold text-teal-700">Add Medical Report</h1>

      <div className="rounded-xl bg-white p-8 shadow-sm">
        <form onSubmit={handleSubmit} className="space-y-6">
          {formError && (
            <div className="rounded-lg bg-red-50 p-4 text-sm text-red-600">
              {formError}
            </div>
          )}
          {reportError && (
            <div className="rounded-lg bg-red-50 p-4 text-sm text-red-600">
              {reportError}
            </div>
          )}
          {reportSuccess && (
            <div className="rounded-lg bg-green-50 p-4 text-sm text-green-600">
              {reportSuccess}
            </div>
          )}

          <Input
            label="Appointment ID"
            type="number"
            value={appointmentId}
            onChange={(e) => setAppointmentId(e.target.value)}
            placeholder="Enter appointment ID"
            required
          />

          <Input
            label="Diagnosis *"
            value={diagnosis}
            onChange={(e) => setDiagnosis(e.target.value)}
            placeholder="e.g. Viral fever"
            required
          />

          <Input
            label="Test recommended (optional)"
            value={testRecommended}
            onChange={(e) => setTestRecommended(e.target.value)}
            placeholder="e.g. Blood test"
          />

          <div>
            <label className="block">
              <span className="mb-1 block text-sm font-medium text-gray-700">
                Remarks (optional)
              </span>
              <textarea
                value={remarks}
                onChange={(e) => setRemarks(e.target.value)}
                rows={4}
                placeholder="Additional remarks..."
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
              />
            </label>
          </div>

          <Button type="submit" disabled={isSavingReport}>
            {isSavingReport ? "Saving..." : "Save Report"}
          </Button>
        </form>
      </div>
    </div>
  );
}

export default function AddReportPage() {
  return (
    <Suspense>
      <AddReportForm />
    </Suspense>
  );
}
