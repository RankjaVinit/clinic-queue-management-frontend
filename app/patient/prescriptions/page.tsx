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
import { fetchPrescriptionsThunk } from "@/store/slices/patientSlice";
import { useEffect } from "react";

export default function MyPrescriptionsPage() {
  const dispatch = useAppDispatch();
  const { prescriptions, isPrescriptionsLoading, prescriptionsError } =
    useAppSelector((s) => s.patient);

  useEffect(() => {
    void dispatch(fetchPrescriptionsThunk());
  }, [dispatch]);

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold text-teal-700">My Prescriptions</h1>

      <div className="rounded-xl bg-white shadow-sm">
        {isPrescriptionsLoading ? (
          <div className="p-8 text-center text-gray-600">
            Loading prescriptions...
          </div>
        ) : prescriptionsError ? (
          <div className="p-8 text-center text-red-600">
            {prescriptionsError}
          </div>
        ) : prescriptions.length === 0 ? (
          <div className="p-8 text-center text-gray-600">
            No prescriptions found.
          </div>
        ) : (
          <Table>
            <TableHead>
              <TableRow>
                <TableHeaderCell>Doctor</TableHeaderCell>
                <TableHeaderCell>Medication</TableHeaderCell>
                <TableHeaderCell>Dosage</TableHeaderCell>
                <TableHeaderCell>Duration</TableHeaderCell>
                <TableHeaderCell>Date</TableHeaderCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {prescriptions.map((prescription) => (
                <TableRow key={prescription.id}>
                  <TableCell>{prescription.doctorName}</TableCell>
                  <TableCell>{prescription.medication}</TableCell>
                  <TableCell>{prescription.dosage}</TableCell>
                  <TableCell>{prescription.duration}</TableCell>
                  <TableCell>{prescription.date}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </div>
    </div>
  );
}
