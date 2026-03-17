import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import api from "@/utils/axios";

export type UserRole = "admin" | "doctor" | "receptionist" | "patient";

export type User = {
  id?: number;
  name?: string;
  email?: string;
  role?: UserRole;
  clinicId?: number;
  clinicName?: string;
  clinicCode?: string;
};

type UserState = {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
};

const initialState: UserState = {
  user: null,
  token: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,
};

export const loginThunk = createAsyncThunk<
  { token: string; user: User },
  { email: string; password: string },
  { rejectValue: string }
>("user/login", async (credentials, { rejectWithValue }) => {
  try {
    const response = await api.post<{ token: string; user: User }>(
      "/auth/login",
      credentials,
    );
    return response.data;
  } catch (err: unknown) {
    const axiosError = err as {
      response?: { data?: { error?: string; message?: string } };
    };
    return rejectWithValue(
      axiosError.response?.data?.error ??
        axiosError.response?.data?.message ??
        "Login failed. Please check your credentials.",
    );
  }
});

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setUser(state, action: PayloadAction<{ user: User; token: string }>) {
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.isAuthenticated = true;
      state.error = null;
    },
    clearUser(state) {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginThunk.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(loginThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.token = action.payload.token;
        state.user = action.payload.user;
        state.isAuthenticated = true;
        state.error = null;
      })
      .addCase(loginThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload ?? "Login failed.";
      });
  },
});

export const { setUser, clearUser } = userSlice.actions;
export default userSlice.reducer;
