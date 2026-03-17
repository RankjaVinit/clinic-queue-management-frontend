"use client";

import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  bookAppointmentThunk,
  clearBookingStatus,
  type BookAppointmentPayload,
} from "@/store/slices/patientSlice";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function BookAppointmentPage() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const { isBookingAppointment, bookingError, bookingSuccess } = useAppSelector(
    (s) => s.patient,
  );

  const [form, setForm] = useState<BookAppointmentPayload>({
    appointmentDate: "",
    timeSlot: "",
  });
  const [formError, setFormError] = useState<string | null>(null);

  const timeSlotOptions = [
    { label: "Select slot", value: "" },
    { label: "09:00-09:15", value: "09:00-09:15" },
    { label: "09:15-09:30", value: "09:15-09:30" },
    { label: "09:30-09:45", value: "09:30-09:45" },
    { label: "09:45-10:00", value: "09:45-10:00" },
    { label: "10:00-10:15", value: "10:00-10:15" },
    { label: "10:15-10:30", value: "10:15-10:30" },
    { label: "10:30-10:45", value: "10:30-10:45" },
    { label: "10:45-11:00", value: "10:45-11:00" },
    { label: "11:00-11:15", value: "11:00-11:15" },
    { label: "11:15-11:30", value: "11:15-11:30" },
    { label: "11:30-11:45", value: "11:30-11:45" },
    { label: "11:45-12:00", value: "11:45-12:00" },
    { label: "14:00-14:15", value: "14:00-14:15" },
    { label: "14:15-14:30", value: "14:15-14:30" },
    { label: "14:30-14:45", value: "14:30-14:45" },
    { label: "14:45-15:00", value: "14:45-15:00" },
    { label: "15:00-15:15", value: "15:00-15:15" },
  ];

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    dispatch(clearBookingStatus());

    if (!form.appointmentDate) {
      setFormError("Please select an appointment date.");
      return;
    }
    if (!form.timeSlot) {
      setFormError("Please select a time slot.");
      return;
    }

    const result = await dispatch(bookAppointmentThunk(form));

    if (bookAppointmentThunk.fulfilled.match(result)) {
      setForm({ appointmentDate: "", timeSlot: "" });
      setTimeout(() => {
        router.push("/patient/appointments");
      }, 1500);
    }
  };

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold text-teal-700">Book Appointment</h1>

      <div className="rounded-xl bg-white p-8 shadow-sm">
        <form onSubmit={handleSubmit} className="space-y-6">
          {formError && (
            <div className="rounded-lg bg-red-50 p-4 text-sm text-red-600">
              {formError}
            </div>
          )}

          {bookingError && (
            <div className="rounded-lg bg-red-50 p-4 text-sm text-red-600">
              {bookingError}
            </div>
          )}

          {bookingSuccess && (
            <div className="rounded-lg bg-green-50 p-4 text-sm text-green-600">
              {bookingSuccess}
            </div>
          )}

          <Input
            label="Appointment Date"
            name="appointmentDate"
            type="date"
            min={new Date().toISOString().split("T")[0]}
            value={form.appointmentDate}
            onChange={handleChange}
            required
          />

          <Select
            label="Time slot"
            name="timeSlot"
            value={form.timeSlot}
            onChange={handleChange}
            options={timeSlotOptions}
            required
          />

          <Button type="submit" disabled={isBookingAppointment}>
            {isBookingAppointment ? "Booking..." : "Book Appointment"}
          </Button>
        </form>
      </div>
    </div>
  );
}
