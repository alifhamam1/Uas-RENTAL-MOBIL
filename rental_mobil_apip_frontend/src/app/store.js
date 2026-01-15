import { configureStore } from "@reduxjs/toolkit";
import { authApi } from "@/features/auth";
import { authReducer } from "@/features/auth";
import { mobilApi } from "@/features/dashboard/api/mobilApi";
import { transaksiApi } from "@/features/transaksi/api/transaksiApi";

/**
 * Redux Store Configuration
 * - Mengintegrasikan RTK Query untuk data fetching
 * - Menambahkan auth reducer untuk state management
 * - Middleware otomatis ditambahkan oleh RTK Query
 */
const apis = [authApi, mobilApi, transaksiApi];

export const store = configureStore({
  reducer: {
    auth: authReducer,
    ...Object.fromEntries(apis.map((api) => [api.reducerPath, api.reducer])),
  },
  middleware: (gDM) => gDM().concat(apis.map((api) => api.middleware)),
});
