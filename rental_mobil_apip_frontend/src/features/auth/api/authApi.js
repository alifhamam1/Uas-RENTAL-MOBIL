import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { logger } from "@/lib/logger";

/**
 * RTK Query API untuk Authentication
 * - Login: POST /auth/login
 * - Register: POST /auth/register (placeholder)
 */
export const authApi = createApi({
  reducerPath: "authApi",
  baseQuery: fetchBaseQuery({
    baseUrl: import.meta.env.VITE_API_URL,
    prepareHeaders: (headers, { getState }) => {
      const token = getState()?.auth?.token;
      if (token) headers.set("authorization", `Bearer ${token}`);
      return headers;
    },
  }),
  tagTypes: ["Auth"],
  endpoints: (builder) => ({
    login: builder.mutation({
      query: (credentials) => ({
        url: "/login",
        method: "POST",
        body: credentials, // { email, password }
      }),
      // Normalisasi shape response sukses agar komponen lebih sederhana
      transformResponse: (response) => {
        // Ekspektasi response sukses:
        // { success: true, message, data: { token_type, access_token, abilities, user } }
        const d = response?.data ?? {};
        return {
          success: Boolean(response?.success),
          message: response?.message,
          tokenType: d?.token_type ?? "Bearer",
          token: d?.access_token ?? null,
          abilities: d?.abilities ?? [],
          user: d?.user ?? null,
        };
      },
      onQueryStarted: async (args, { queryFulfilled }) => {
        try {
          const { data } = await queryFulfilled;
          logger.info("Login successful", { user: data?.user?.email });
        } catch (error) {
          // error shape pada kegagalan validasi atau kredensial salah
          logger.error("Login failed", { error: error?.error || error?.data });
        }
      },
    }),

    // Opsional: register (tetap sesuai struktur project kamu)
    register: builder.mutation({
      query: (userData) => ({
        url: "/register",
        method: "POST",
        body: userData,
      }),
    }),
  }),
});

export const { useLoginMutation, useRegisterMutation } = authApi;
