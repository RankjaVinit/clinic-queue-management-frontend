import { configureStore } from "@reduxjs/toolkit";
import adminReducer from "./slices/adminSlice";
import userReducer from "./slices/userSlice";
import patientReducer from "./slices/patientSlice";
import receptionistReducer from "./slices/receptionistSlice";
import doctorReducer from "./slices/doctorSlice";

export const store = configureStore({
  reducer: {
    admin: adminReducer,
    user: userReducer,
    patient: patientReducer,
    receptionist: receptionistReducer,
    doctor: doctorReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
