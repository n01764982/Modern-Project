import { configureStore } from "@reduxjs/toolkit";
import marathonReducer from "./marathonSlice";
import authReducer from "./authSlice";


export const store = configureStore({
  reducer: {
    auth: authReducer,
    marathons: marathonReducer
  },
});
