import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "@/utils/axios";

export type QueueEntry = {
  id: number;
  tokenNumber: number;
  status: "waiting" | "in_progress" | "done" | "skipped";
  queueDate: string;
  appointmentId: number;
  patientName?: string;
  patientPhone?: string;
  timeSlot?: string;
  appointment?: {
    timeSlot?: string;
    patient?: {
      name?: string;
      phone?: string;
    };
  };
};

export type QueueStatusUpdate = {
  id: number;
  status: "in-progress" | "done" | "skipped";
};

type ReceptionistState = {
  queue: QueueEntry[];
  isQueueLoading: boolean;
  queueError: string | null;
  updatingIds: number[];
  updateError: string | null;
};

const initialState: ReceptionistState = {
  queue: [],
  isQueueLoading: false,
  queueError: null,
  updatingIds: [],
  updateError: null,
};

export const fetchQueueThunk = createAsyncThunk(
  "receptionist/fetchQueue",
  async (date: string, { rejectWithValue }) => {
    try {
      const response = await api.get(`/queue?date=${date}`);
      return response.data.data || response.data;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch queue"
      );
    }
  }
);

export const updateQueueStatusThunk = createAsyncThunk(
  "receptionist/updateQueueStatus",
  async ({ id, status }: QueueStatusUpdate, { rejectWithValue }) => {
    try {
      const response = await api.patch(`/queue/${id}`, { status });
      return {data: response.data, id, status};
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.error ||
          error.response?.data?.message ||
          "Failed to update status"
      );
    }
  }
);

const receptionistSlice = createSlice({
  name: "receptionist",
  initialState,
  reducers: {
    clearUpdateError: (state) => {
      state.updateError = null;
    },
  },
  extraReducers: (builder) => {
    // Fetch queue
    builder
      .addCase(fetchQueueThunk.pending, (state) => {
        state.isQueueLoading = true;
        state.queueError = null;
      })
      .addCase(fetchQueueThunk.fulfilled, (state, action) => {
        state.isQueueLoading = false;
        state.queue = Array.isArray(action.payload) ? action.payload : [];
      })
      .addCase(fetchQueueThunk.rejected, (state, action) => {
        state.isQueueLoading = false;
        state.queueError = action.payload as string;
      });

    // Update queue status — update in-place so UI reflects change instantly
    builder
      .addCase(updateQueueStatusThunk.pending, (state, action) => {
        state.updatingIds.push(action.meta.arg.id);
        state.updateError = null;
      })
      .addCase(updateQueueStatusThunk.fulfilled, (state, action) => {
        state.updatingIds = state.updatingIds.filter(
          (id) => id !== action.meta.arg.id
        );
        const { id, status } = action.payload;
        const updated = state.queue.find((q) => q.id === id);
        // API accepts "in-progress" (hyphen) but state/server uses "in_progress" (underscore)
        if (updated)
          updated.status = status.replace(/-/g, "_") as QueueEntry["status"];
      })
      .addCase(updateQueueStatusThunk.rejected, (state, action) => {
        state.updatingIds = state.updatingIds.filter(
          (id) => id !== action.meta.arg.id
        );
        state.updateError = action.payload as string;
      });
  },
});

export const { clearUpdateError } = receptionistSlice.actions;
export default receptionistSlice.reducer;
