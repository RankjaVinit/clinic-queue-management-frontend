import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "@/utils/axios";

export type Appointment = {
  id: number;
  patientId: number;
  patientName: string;
  doctorId?: number;
  doctorName?: string;
  appointmentDate: string;
  timeSlot: string;
  status: "scheduled" | "completed" | "cancelled";
  queueEntry?: {
    id: number;
    tokenNumber: number;
    status: "waiting" | "in_progress" | "completed" | "skipped";
    queueDate: string;
  };
  prescription?: {
    id: number;
    medicines?: Array<{ name: string; dosage: string; duration: string }>;
    notes?: string;
    createdAt?: string;
  } | null;
  report?: {
    id: number;
    diagnosis?: string;
    testRecommended?: string;
    remarks?: string;
    createdAt?: string;
  } | null;
};

export type Prescription = {
  id: number;
  appointmentId: number;
  doctorName: string;
  medication: string;
  dosage: string;
  duration: string;
  date: string;
};

export type Report = {
  id: number;
  appointmentId: number;
  doctorName: string;
  diagnosis: string;
  notes: string;
  date: string;
};

export type BookAppointmentPayload = {
  doctorId?: number;
  appointmentDate: string;
  timeSlot: string;
};

export type CreatePrescriptionPayload = {
  appointmentId: number;
  medication: string;
  dosage: string;
  duration: string;
};

export type CreateReportPayload = {
  appointmentId: number;
  diagnosis: string;
  notes: string;
};

type PatientState = {
  appointments: Appointment[];
  prescriptions: Prescription[];
  reports: Report[];
  selectedAppointment: Appointment | null;
  isAppointmentsLoading: boolean;
  appointmentsError: string | null;
  isPrescriptionsLoading: boolean;
  prescriptionsError: string | null;
  isReportsLoading: boolean;
  reportsError: string | null;
  isBookingAppointment: boolean;
  bookingError: string | null;
  bookingSuccess: string | null;
};

const initialState: PatientState = {
  appointments: [],
  prescriptions: [],
  reports: [],
  selectedAppointment: null,
  isAppointmentsLoading: false,
  appointmentsError: null,
  isPrescriptionsLoading: false,
  prescriptionsError: null,
  isReportsLoading: false,
  reportsError: null,
  isBookingAppointment: false,
  bookingError: null,
  bookingSuccess: null,
};

// Thunks
export const fetchAppointmentsThunk = createAsyncThunk(
  "patient/fetchAppointments",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get("/appointments/my");
      return response.data.data || response.data;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch appointments"
      );
    }
  }
);

export const fetchPrescriptionsThunk = createAsyncThunk(
  "patient/fetchPrescriptions",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get("/prescriptions/my");
      return response.data.data || response.data;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch prescriptions"
      );
    }
  }
);

export const fetchReportsThunk = createAsyncThunk(
  "patient/fetchReports",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get("/reports/my");
      return response.data.data || response.data;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch reports"
      );
    }
  }
);

export const bookAppointmentThunk = createAsyncThunk(
  "patient/bookAppointment",
  async (payload: BookAppointmentPayload, { rejectWithValue }) => {
    try {
      const response = await api.post("/appointments", payload);
      return response.data.data || response.data;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to book appointment"
      );
    }
  }
);

export const fetchAppointmentDetailsThunk = createAsyncThunk(
  "patient/fetchAppointmentDetails",
  async (appointmentId: number, { rejectWithValue }) => {
    try {
      const response = await api.get(`/appointments/${appointmentId}`);
      return response.data.data || response.data;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch appointment details"
      );
    }
  }
);

// Slice
const patientSlice = createSlice({
  name: "patient",
  initialState,
  reducers: {
    clearBookingStatus: (state) => {
      state.bookingError = null;
      state.bookingSuccess = null;
    },
  },
  extraReducers: (builder) => {
    // Fetch Appointments
    builder
      .addCase(fetchAppointmentsThunk.pending, (state) => {
        state.isAppointmentsLoading = true;
        state.appointmentsError = null;
      })
      .addCase(fetchAppointmentsThunk.fulfilled, (state, action) => {
        state.isAppointmentsLoading = false;
        state.appointments = Array.isArray(action.payload)
          ? action.payload
          : [];
      })
      .addCase(fetchAppointmentsThunk.rejected, (state, action) => {
        state.isAppointmentsLoading = false;
        state.appointmentsError = action.payload as string;
      });

    // Fetch Prescriptions
    builder
      .addCase(fetchPrescriptionsThunk.pending, (state) => {
        state.isPrescriptionsLoading = true;
        state.prescriptionsError = null;
      })
      .addCase(fetchPrescriptionsThunk.fulfilled, (state, action) => {
        state.isPrescriptionsLoading = false;
        state.prescriptions = Array.isArray(action.payload)
          ? action.payload
          : [];
      })
      .addCase(fetchPrescriptionsThunk.rejected, (state, action) => {
        state.isPrescriptionsLoading = false;
        state.prescriptionsError = action.payload as string;
      });

    // Fetch Reports
    builder
      .addCase(fetchReportsThunk.pending, (state) => {
        state.isReportsLoading = true;
        state.reportsError = null;
      })
      .addCase(fetchReportsThunk.fulfilled, (state, action) => {
        state.isReportsLoading = false;
        state.reports = Array.isArray(action.payload) ? action.payload : [];
      })
      .addCase(fetchReportsThunk.rejected, (state, action) => {
        state.isReportsLoading = false;
        state.reportsError = action.payload as string;
      });

    // Book Appointment
    builder
      .addCase(bookAppointmentThunk.pending, (state) => {
        state.isBookingAppointment = true;
        state.bookingError = null;
        state.bookingSuccess = null;
      })
      .addCase(bookAppointmentThunk.fulfilled, (state, action) => {
        state.isBookingAppointment = false;
        state.bookingSuccess = "Appointment booked successfully!";
        state.appointments.push(action.payload);
      })
      .addCase(bookAppointmentThunk.rejected, (state, action) => {
        state.isBookingAppointment = false;
        state.bookingError = action.payload as string;
      });

    // Fetch Appointment Details
    builder
      .addCase(fetchAppointmentDetailsThunk.pending, (state) => {
        state.isAppointmentsLoading = true;
        state.appointmentsError = null;
      })
      .addCase(fetchAppointmentDetailsThunk.fulfilled, (state, action) => {
        state.isAppointmentsLoading = false;
        state.selectedAppointment = action.payload;
      })
      .addCase(fetchAppointmentDetailsThunk.rejected, (state, action) => {
        state.isAppointmentsLoading = false;
        state.appointmentsError = action.payload as string;
      });
  },
});

export const { clearBookingStatus } = patientSlice.actions;
export default patientSlice.reducer;
