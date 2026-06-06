import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../slices/auth/authSlice";
import doctorsReducer from "../slices/doctors/doctorsSlice";
import authorsReducer from "../slices/authors/authorsSlice";
import enrollmentsReducer from "../slices/enrollments/enrollmentsSlice";
import settingsReducer from "../slices/settings/settingsSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    doctors: doctorsReducer,
    authors: authorsReducer,
    enrollments: enrollmentsReducer,
    settings: settingsReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
