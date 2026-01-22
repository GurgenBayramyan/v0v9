import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./features/userSlice/user.slice";

export const store = configureStore({
  reducer: {
    usersSlice: userReducer,
  },
});

// Infer RootState and AppDispatch types for TypeScript
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;