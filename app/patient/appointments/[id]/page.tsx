"use client";

import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { fetchAppointmentDetailsThunk } from "@/store/slices/patientSlice";
import { useEffect } from "react";

type AppointmentDetailsPageProps = {
  params: Promise<{ id: string }>;
};

export default function AppointmentDetailsPage({
  params,
}: AppointmentDetailsPageProps) {
  const dispatch = useAppDispatch();
  const { selectedAppointment, isAppointmentsLoading, appointmentsError } =
    useAppSelector((s) => s.patient);

  useEffect(() => {
    const load = async () => {
      const routeParams = await params;
      const appointmentId = Number(routeParams.id);
      if (!Number.isNaN(appointmentId)) {
        void dispatch(fetchAppointmentDetailsThunk(appointmentId));
      }
    };

    void load();
  }, [dispatch, params]);

  if (isAppointmentsLoading) {
    return (
      <div className="rounded-xl bg-white p-8 text-center text-gray-600 shadow-sm">
        Loading appointment details...
      </div>
    );
  }

  if (appointmentsError) {
    return (
      <div className="rounded-xl bg-white p-8 text-center text-red-600 shadow-sm">
        {appointmentsError}
      </div>
    );
  }

  if (!selectedAppointment) {
    return (
      <div className="rounded-xl bg-white p-8 text-center text-gray-600 shadow-sm">
        Appointment not found.
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold text-teal-700">Appointment Details</h1>

      <div className="rounded-xl bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-lg font-semibold text-gray-900">Visit Info</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <div className="text-sm text-gray-500">Date</div>
            <div className="font-medium text-gray-900">
              {selectedAppointment.appointmentDate}
            </div>
          </div>
          <div>
            <div className="text-sm text-gray-500">Time Slot</div>
            <div className="font-medium text-gray-900">
              {selectedAppointment.timeSlot}
            </div>
          </div>
          <div>
            <div className="text-sm text-gray-500">Token</div>
            <div className="font-medium text-gray-900">
              {selectedAppointment.queueEntry?.tokenNumber ?? "-"}
            </div>
          </div>
          <div>
            <div className="text-sm text-gray-500">Status</div>
            <div className="font-medium text-gray-900">
              {selectedAppointment.queueEntry?.status ||
                selectedAppointment.status}
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-xl bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-lg font-semibold text-gray-900">
          Prescription
        </h2>
        {selectedAppointment.prescription ? (
          <div className="space-y-4 text-sm text-gray-700">
            {selectedAppointment.prescription.medicines &&
            selectedAppointment.prescription.medicines.length > 0 ? (
              <div className="overflow-hidden rounded-lg border border-gray-200">
                <table className="w-full text-sm">
                  <thead className="bg-gray-50 text-xs text-gray-500">
                    <tr>
                      <th className="px-4 py-2 text-left font-medium">Name</th>
                      <th className="px-4 py-2 text-left font-medium">
                        Dosage
                      </th>
                      <th className="px-4 py-2 text-left font-medium">
                        Duration
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {selectedAppointment.prescription.medicines.map(
                      (med, idx) => (
                        <tr key={idx} className="border-t border-gray-100">
                          <td className="px-4 py-2">{med.name}</td>
                          <td className="px-4 py-2">{med.dosage}</td>
                          <td className="px-4 py-2">{med.duration}</td>
                        </tr>
                      ),
                    )}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="text-gray-500">No medicines listed.</p>
            )}
            {selectedAppointment.prescription.notes && (
              <p>
                <span className="font-semibold text-gray-900">Notes:</span>{" "}
                {selectedAppointment.prescription.notes}
              </p>
            )}
          </div>
        ) : (
          <p className="text-sm text-gray-600">No prescription added yet.</p>
        )}
      </div>

      <div className="rounded-xl bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-lg font-semibold text-gray-900">
          Medical Report
        </h2>
        {selectedAppointment.report ? (
          <div className="space-y-2 text-sm text-gray-700">
            <p>
              <span className="font-semibold text-gray-900">Diagnosis:</span>{" "}
              {selectedAppointment.report.diagnosis || "-"}
            </p>
            {selectedAppointment.report.testRecommended && (
              <p>
                <span className="font-semibold text-gray-900">
                  Test recommended:
                </span>{" "}
                {selectedAppointment.report.testRecommended}
              </p>
            )}
            {selectedAppointment.report.remarks && (
              <p>
                <span className="font-semibold text-gray-900">Remarks:</span>{" "}
                {selectedAppointment.report.remarks}
              </p>
            )}
          </div>
        ) : (
          <p className="text-sm text-gray-600">No report added yet.</p>
        )}
      </div>
    </div>
  );
}
