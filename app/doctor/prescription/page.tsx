"use client";

import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  addPrescriptionThunk,
  clearPrescriptionStatus,
  type PrescriptionMedicine,
} from "@/store/slices/doctorSlice";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";

function AddPrescriptionForm() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const searchParams = useSearchParams();

  const { isSavingPrescription, prescriptionError, prescriptionSuccess } =
    useAppSelector((s) => s.doctor);

  const [appointmentId, setAppointmentId] = useState(
    searchParams.get("appointmentId") ?? "",
  );
  const [medicines, setMedicines] = useState<PrescriptionMedicine[]>([
    { name: "", dosage: "", duration: "" },
  ]);
  const [notes, setNotes] = useState("");
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    dispatch(clearPrescriptionStatus());
  }, [dispatch]);

  const updateMedicine = (
    index: number,
    field: keyof PrescriptionMedicine,
    value: string,
  ) => {
    setMedicines((prev) =>
      prev.map((m, i) => (i === index ? { ...m, [field]: value } : m)),
    );
  };

  const addMedicineRow = () => {
    setMedicines((prev) => [...prev, { name: "", dosage: "", duration: "" }]);
  };

  const removeMedicineRow = (index: number) => {
    setMedicines((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    dispatch(clearPrescriptionStatus());

    const id = Number(appointmentId);
    if (!appointmentId || Number.isNaN(id)) {
      setFormError("Please enter a valid Appointment ID.");
      return;
    }
    const validMedicines = medicines.filter(
      (m) => m.name.trim() && m.dosage.trim() && m.duration.trim(),
    );
    if (validMedicines.length === 0) {
      setFormError(
        "Add at least one medicine with name, dosage, and duration.",
      );
      return;
    }

    const result = await dispatch(
      addPrescriptionThunk({
        appointmentId: id,
        medicines: validMedicines,
        notes: notes.trim() || undefined,
      }),
    );

    if (addPrescriptionThunk.fulfilled.match(result)) {
      setMedicines([{ name: "", dosage: "", duration: "" }]);
      setNotes("");
    }
  };

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold text-teal-700">Add Prescription</h1>

      <div className="rounded-xl bg-white p-8 shadow-sm">
        <form onSubmit={handleSubmit} className="space-y-6">
          {formError && (
            <div className="rounded-lg bg-red-50 p-4 text-sm text-red-600">
              {formError}
            </div>
          )}
          {prescriptionError && (
            <div className="rounded-lg bg-red-50 p-4 text-sm text-red-600">
              {prescriptionError}
            </div>
          )}
          {prescriptionSuccess && (
            <div className="rounded-lg bg-green-50 p-4 text-sm text-green-600">
              {prescriptionSuccess}
            </div>
          )}

          {/* Appointment ID */}
          <Input
            label="Appointment ID"
            type="number"
            value={appointmentId}
            onChange={(e) => setAppointmentId(e.target.value)}
            placeholder="Enter appointment ID"
            required
          />

          {/* Medicines */}
          <div>
            <h2 className="mb-4 text-lg font-semibold text-gray-900">
              Medicines
            </h2>
            <div className="space-y-3">
              {medicines.map((med, idx) => (
                <div
                  key={idx}
                  className="grid grid-cols-3 gap-3 rounded-lg border border-gray-200 p-3"
                >
                  <div>
                    <span className="mb-1 block text-sm font-medium text-gray-700">
                      Name
                    </span>
                    <input
                      type="text"
                      value={med.name}
                      onChange={(e) =>
                        updateMedicine(idx, "name", e.target.value)
                      }
                      placeholder="e.g. Paracetamol"
                      className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
                    />
                  </div>
                  <div>
                    <span className="mb-1 block text-sm font-medium text-gray-700">
                      Dosage
                    </span>
                    <input
                      type="text"
                      value={med.dosage}
                      onChange={(e) =>
                        updateMedicine(idx, "dosage", e.target.value)
                      }
                      placeholder="e.g. 500mg"
                      className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
                    />
                  </div>
                  <div className="flex items-end gap-2">
                    <div className="flex-1">
                      <span className="mb-1 block text-sm font-medium text-gray-700">
                        Duration
                      </span>
                      <input
                        type="text"
                        value={med.duration}
                        onChange={(e) =>
                          updateMedicine(idx, "duration", e.target.value)
                        }
                        placeholder="e.g. 5 days"
                        className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
                      />
                    </div>
                    {medicines.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeMedicineRow(idx)}
                        className="mb-0.5 rounded-lg border border-red-200 px-2 py-2 text-xs text-red-500 transition hover:bg-red-50"
                      >
                        ✕
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={addMedicineRow}
              className="mt-3 rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-600 transition hover:bg-gray-50"
            >
              + Add medicine
            </button>
          </div>

          {/* Notes */}
          <div>
            <label className="block">
              <span className="mb-1 block text-sm font-medium text-gray-700">
                Notes (optional)
              </span>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={4}
                placeholder="e.g. After food"
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
              />
            </label>
          </div>

          <Button type="submit" disabled={isSavingPrescription}>
            {isSavingPrescription ? "Saving..." : "Save Prescription"}
          </Button>
        </form>
      </div>
    </div>
  );
}

export default function AddPrescriptionPage() {
  return (
    <Suspense>
      <AddPrescriptionForm />
    </Suspense>
  );
}
