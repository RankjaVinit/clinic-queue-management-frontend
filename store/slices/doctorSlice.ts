import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "@/utils/axios";

export type DoctorQueueItem = {
  id: number;
  tokenNumber: number;
  status: "waiting" | "in_progress" | "done" | "skipped";
  patientName: string;
  patientId: number;
  appointmentId: number;
};

export type PrescriptionMedicine = {
  name: string;
  dosage: string;
  duration: string;
};

export type AddPrescriptionPayload = {
  appointmentId: number;
  medicines: PrescriptionMedicine[];
  notes?: string;
};

export type AddReportPayload = {
  appointmentId: number;
  diagnosis: string;
  testRecommended?: string;
  remarks?: string;
};

type DoctorState = {
  queue: DoctorQueueItem[];
  isQueueLoading: boolean;
  queueError: string | null;
  isSavingPrescription: boolean;
  prescriptionError: string | null;
  prescriptionSuccess: string | null;
  isSavingReport: boolean;
  reportError: string | null;
  reportSuccess: string | null;
};

const initialState: DoctorState = {
  queue: [],
  isQueueLoading: false,
  queueError: null,
  isSavingPrescription: false,
  prescriptionError: null,
  prescriptionSuccess: null,
  isSavingReport: false,
  reportError: null,
  reportSuccess: null,
};

export const fetchDoctorQueueThunk = createAsyncThunk(
  "doctor/fetchQueue",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get("/doctor/queue");
      return response.data.data || response.data;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch queue"
      );
    }
  }
);

export const addPrescriptionThunk = createAsyncThunk(
  "doctor/addPrescription",
  async (
    { appointmentId, medicines, notes }: AddPrescriptionPayload,
    { rejectWithValue }
  ) => {
    try {
      const response = await api.post(`/prescriptions/${appointmentId}`, {
        medicines,
        notes,
      });
      return response.data.data || response.data;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.error ||
          error.response?.data?.message ||
          "Failed to save prescription"
      );
    }
  }
);

export const addReportThunk = createAsyncThunk(
  "doctor/addReport",
  async (
    { appointmentId, diagnosis, testRecommended, remarks }: AddReportPayload,
    { rejectWithValue }
  ) => {
    try {
      const response = await api.post(`/reports/${appointmentId}`, {
        diagnosis,
        testRecommended,
        remarks,
      });
      return response.data.data || response.data;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.error ||
          error.response?.data?.message ||
          "Failed to save report"
      );
    }
  }
);

const doctorSlice = createSlice({
  name: "doctor",
  initialState,
  reducers: {
    clearPrescriptionStatus: (state) => {
      state.prescriptionError = null;
      state.prescriptionSuccess = null;
    },
    clearReportStatus: (state) => {
      state.reportError = null;
      state.reportSuccess = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchDoctorQueueThunk.pending, (state) => {
        state.isQueueLoading = true;
        state.queueError = null;
      })
      .addCase(fetchDoctorQueueThunk.fulfilled, (state, action) => {
        state.isQueueLoading = false;
        state.queue = Array.isArray(action.payload) ? action.payload : [];
      })
      .addCase(fetchDoctorQueueThunk.rejected, (state, action) => {
        state.isQueueLoading = false;
        state.queueError = action.payload as string;
      });

    builder
      .addCase(addPrescriptionThunk.pending, (state) => {
        state.isSavingPrescription = true;
        state.prescriptionError = null;
        state.prescriptionSuccess = null;
      })
      .addCase(addPrescriptionThunk.fulfilled, (state) => {
        state.isSavingPrescription = false;
        state.prescriptionSuccess = "Prescription saved successfully!";
      })
      .addCase(addPrescriptionThunk.rejected, (state, action) => {
        state.isSavingPrescription = false;
        state.prescriptionError = action.payload as string;
      });

    builder
      .addCase(addReportThunk.pending, (state) => {
        state.isSavingReport = true;
        state.reportError = null;
        state.reportSuccess = null;
      })
      .addCase(addReportThunk.fulfilled, (state) => {
        state.isSavingReport = false;
        state.reportSuccess = "Report saved successfully!";
      })
      .addCase(addReportThunk.rejected, (state, action) => {
        state.isSavingReport = false;
        state.reportError = action.payload as string;
      });
  },
});

export const { clearPrescriptionStatus, clearReportStatus } =
  doctorSlice.actions;
export default doctorSlice.reducer;
