import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { logger } from "@/lib/logger";

/**
 * Helper: build query string untuk endpoint transaksi
 * Contoh yang diminta: per_page=100&order=asc&with_payment=1&with_pelanggan&with_mobil
 */
function buildTransaksiQuery(params = {}) {
  const {
    per_page = 10,
    order = "asc",
    page,
    sort,
    q,
    with_payment,
    with_pelanggan,
    with_mobil,
    filter = {},
  } = params;

  const usp = new URLSearchParams();

  usp.set("per_page", String(per_page));
  usp.set("order", String(order).toLowerCase() === "desc" ? "desc" : "asc");
  if (page != null) usp.set("page", String(page));
  if (sort) usp.set("sort", String(sort));
  if (q) usp.set("q", String(q));

  // flag expansions: terima boolean -> 1/0; juga dukung presence-only
  const setFlag = (key, val) => {
    if (val === undefined || val === null) return;
    if (typeof val === "boolean") usp.set(key, val ? "1" : "0");
    else if (val === "" || val === true) usp.set(key, "");
    else usp.set(key, String(val));
  };

  setFlag("with_payment", with_payment);
  setFlag("with_pelanggan", with_pelanggan);
  setFlag("with_mobil", with_mobil);

  // filter opsional
  if (filter && typeof filter === "object") {
    const {
      status, // e.g. "pending" | "berjalan" | "selesai" | "batal"
      pelanggan_id,
      mobil_id,
      tanggal_mulai_start,
      tanggal_mulai_end,
      tanggal_selesai_start,
      tanggal_selesai_end,
    } = filter;

    if (status) usp.set("filter[status]", String(status));
    if (pelanggan_id != null)
      usp.set("filter[pelanggan_id]", String(pelanggan_id));
    if (mobil_id != null) usp.set("filter[mobil_id]", String(mobil_id));
    if (tanggal_mulai_start)
      usp.set("filter[tanggal_mulai_start]", String(tanggal_mulai_start));
    if (tanggal_mulai_end)
      usp.set("filter[tanggal_mulai_end]", String(tanggal_mulai_end));
    if (tanggal_selesai_start)
      usp.set("filter[tanggal_selesai_start]", String(tanggal_selesai_start));
    if (tanggal_selesai_end)
      usp.set("filter[tanggal_selesai_end]", String(tanggal_selesai_end));
  }

  const qs = usp.toString();
  return qs ? `?${qs}` : "";
}

/**
 * RTK Query API untuk Transaksi
 * Endpoints:
 * - listTransaksi: GET /transaksi
 * - getTransaksi:  GET /transaksi/:id
 * - createTransaksi: POST /transaksi
 * - updateTransaksi: PATCH /transaksi/:id
 * - deleteTransaksi: DELETE /transaksi/:id
 */
export const transaksiApi = createApi({
  reducerPath: "transaksiApi",
  baseQuery: fetchBaseQuery({
    baseUrl: import.meta.env.VITE_API_URL,
    prepareHeaders: (headers, { getState }) => {
      const token = getState()?.auth?.token;
      if (token) headers.set("authorization", `Bearer ${token}`);
      return headers;
    },
  }),
  tagTypes: ["Transaksi"],
  endpoints: (builder) => ({
    listTransaksi: builder.query({
      /**
       * params: {
       *   per_page?, order?, page?, sort?, q?,
       *   with_payment?, with_pelanggan?, with_mobil?,
       *   filter?: {
       *     status?, pelanggan_id?, mobil_id?,
       *     tanggal_mulai_start?, tanggal_mulai_end?,
       *     tanggal_selesai_start?, tanggal_selesai_end?
       *   }
       * }
       */
      query: (params = {}) => {
        const qs = buildTransaksiQuery(params);
        return { url: `/transaksi${qs}`, method: "GET" };
      },
      transformResponse: (response) => response, // { data: [...], meta: {...} } atau bentuk server-mu
      providesTags: (result) =>
        result?.data
          ? [
              { type: "Transaksi", id: "LIST" },
              ...result.data.map((t) => ({ type: "Transaksi", id: t.id })),
            ]
          : [{ type: "Transaksi", id: "LIST" }],
      onQueryStarted: async (args, { queryFulfilled }) => {
        try {
          const { data } = await queryFulfilled;
          const total = data?.meta?.total ?? data?.data?.length ?? 0;
          logger.info("Fetch transaksi list", { total, params: args });
        } catch (error) {
          logger.error("Fetch transaksi list failed", {
            error: error.message,
            params: args,
          });
        }
      },
      keepUnusedDataFor: 60,
    }),

    getTransaksi: builder.query({
      query: (id) => ({ url: `/transaksi/${id}`, method: "GET" }),
      transformResponse: (response) => response, // { data: {...} }
      providesTags: (result, error, id) => [{ type: "Transaksi", id }],
      onQueryStarted: async (id, { queryFulfilled }) => {
        try {
          const { data } = await queryFulfilled;
          logger.info("Fetch transaksi detail", {
            id,
            status: data?.data?.status || data?.status,
          });
        } catch (error) {
          logger.error("Fetch transaksi detail failed", {
            id,
            error: error.message,
          });
        }
      },
      keepUnusedDataFor: 300,
    }),

    createTransaksi: builder.mutation({
      /**
       * body: {
       *   pelanggan_id?: number, // admin/staff saja (opsional untuk non-admin)
       *   mobil_id: number,
       *   tanggal_mulai: "YYYY-MM-DD",
       *   tanggal_selesai: "YYYY-MM-DD"
       * }
       */
      query: (body) => ({
        url: "/transaksi",
        method: "POST",
        body,
      }),
      transformResponse: (response) => response, // { success, message, data: {...} }
      invalidatesTags: (result) =>
        result?.data?.id
          ? [
              { type: "Transaksi", id: "LIST" },
              { type: "Transaksi", id: result.data.id },
            ]
          : [{ type: "Transaksi", id: "LIST" }],
      onQueryStarted: async (args, { queryFulfilled }) => {
        try {
          const { data } = await queryFulfilled;
          logger.info("Create transaksi success", { id: data?.data?.id });
        } catch (error) {
          logger.error("Create transaksi failed", {
            error: error.message,
            body: args,
          });
        }
      },
    }),

    updateTransaksi: builder.mutation({
      /**
       * arg: { id, patch }
       * patch: field yang diizinkan update (status, tanggal_selesai, dsb)
       */
      query: ({ id, ...patch }) => ({
        url: `/transaksi/${id}`,
        method: "PATCH",
        body: patch,
      }),
      transformResponse: (response) => response,
      invalidatesTags: (result, error, arg) => [
        { type: "Transaksi", id: "LIST" },
        { type: "Transaksi", id: arg?.id },
      ],
      onQueryStarted: async (args, { queryFulfilled }) => {
        try {
          const { data } = await queryFulfilled;
          logger.info("Update transaksi success", { id: args?.id });
        } catch (error) {
          logger.error("Update transaksi failed", {
            error: error.message,
            args,
          });
        }
      },
    }),

    deleteTransaksi: builder.mutation({
      query: (id) => ({
        url: `/transaksi/${id}`,
        method: "DELETE",
      }),
      transformResponse: (response) => response,
      invalidatesTags: (result, error, id) => [
        { type: "Transaksi", id: "LIST" },
        { type: "Transaksi", id },
      ],
      onQueryStarted: async (id, { queryFulfilled }) => {
        try {
          await queryFulfilled;
          logger.info("Delete transaksi success", { id });
        } catch (error) {
          logger.error("Delete transaksi failed", { error: error.message, id });
        }
      },
    }),
  }),
});

export const {
  useListTransaksiQuery,
  useLazyListTransaksiQuery,
  useGetTransaksiQuery,
  useLazyGetTransaksiQuery,
  useCreateTransaksiMutation,
  useUpdateTransaksiMutation,
  useDeleteTransaksiMutation,
} = transaksiApi;
