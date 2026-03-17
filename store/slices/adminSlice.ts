import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "@/utils/axios";

export type AdminClinic = {
  id: number;
  name: string;
  code: string;
  userCount: number;
  appointmentCount: number;
};

export type AdminClinicUser = {
  id: number;
  name: string;
  email: string;
  role: "admin" | "doctor" | "receptionist" | "patient";
  phone?: string;
};

export type CreateAdminUserPayload = {
  name: string;
  email: string;
  password: string;
  role: "doctor" | "receptionist" | "patient";
  phone?: string;
};

type AdminState = {
  clinic: AdminClinic | null;
  users: AdminClinicUser[];
  isClinicLoading: boolean;
  clinicError: string | null;
  isUsersLoading: boolean;
  usersError: string | null;
  isCreatingUser: boolean;
  createUserError: string | null;
  createUserSuccess: string | null;
};

const initialState: AdminState = {
  clinic: null,
  users: [],
  isClinicLoading: false,
  clinicError: null,
  isUsersLoading: false,
  usersError: null,
  isCreatingUser: false,
  createUserError: null,
  createUserSuccess: null,
};

const getErrorMessage = (error: unknown, fallback: string) => {
  const axiosError = error as {
    response?: { data?: { error?: string; message?: string } };
  };

  return (
    axiosError.response?.data?.error ??
    axiosError.response?.data?.message ??
    fallback
  );
};

export const fetchClinicThunk = createAsyncThunk<
  AdminClinic,
  void,
  { rejectValue: string }
>("admin/fetchClinic", async (_, { rejectWithValue }) => {
  try {
    const response = await api.get<AdminClinic>("/admin/clinic");
    return response.data;
  } catch (error) {
    return rejectWithValue(
      getErrorMessage(error, "Failed to load clinic information."),
    );
  }
});

export const fetchUsersThunk = createAsyncThunk<
  AdminClinicUser[],
  void,
  { rejectValue: string }
>("admin/fetchUsers", async (_, { rejectWithValue }) => {
  try {
    const response = await api.get<AdminClinicUser[]>("/admin/users");
    return response.data;
  } catch (error) {
    return rejectWithValue(getErrorMessage(error, "Failed to load users."));
  }
});

export const createUserThunk = createAsyncThunk<
  AdminClinicUser,
  CreateAdminUserPayload,
  { rejectValue: string }
>("admin/createUser", async (payload, { rejectWithValue }) => {
  try {
    const response = await api.post<AdminClinicUser>("/admin/users", payload);
    return response.data;
  } catch (error) {
    return rejectWithValue(getErrorMessage(error, "Failed to create user."));
  }
});

const adminSlice = createSlice({
  name: "admin",
  initialState,
  reducers: {
    clearCreateUserStatus(state) {
      state.createUserError = null;
      state.createUserSuccess = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchClinicThunk.pending, (state) => {
        state.isClinicLoading = true;
        state.clinicError = null;
      })
      .addCase(fetchClinicThunk.fulfilled, (state, action) => {
        state.isClinicLoading = false;
        state.clinic = action.payload;
      })
      .addCase(fetchClinicThunk.rejected, (state, action) => {
        state.isClinicLoading = false;
        state.clinicError = action.payload ?? "Failed to load clinic information.";
      })
      .addCase(fetchUsersThunk.pending, (state) => {
        state.isUsersLoading = true;
        state.usersError = null;
      })
      .addCase(fetchUsersThunk.fulfilled, (state, action) => {
        state.isUsersLoading = false;
        state.users = action.payload;
      })
      .addCase(fetchUsersThunk.rejected, (state, action) => {
        state.isUsersLoading = false;
        state.usersError = action.payload ?? "Failed to load users.";
      })
      .addCase(createUserThunk.pending, (state) => {
        state.isCreatingUser = true;
        state.createUserError = null;
        state.createUserSuccess = null;
      })
      .addCase(createUserThunk.fulfilled, (state, action) => {
        state.isCreatingUser = false;
        state.users.unshift(action.payload);
        state.createUserSuccess = `${action.payload.name} was added successfully.`;
      })
      .addCase(createUserThunk.rejected, (state, action) => {
        state.isCreatingUser = false;
        state.createUserError = action.payload ?? "Failed to create user.";
      });
  },
});

export const { clearCreateUserStatus } = adminSlice.actions;
export default adminSlice.reducer;
