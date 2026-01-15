import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { logger } from "@/lib/logger";

/**
 * Helper: build query string sesuai format backend
 * - Wajib: per_page, order ("asc" | "desc")
 * - Opsional:
 *   - page, sort, q
 *   - with_kategori (boolean | 0|1)
 *   - filter: { status, kategori_id: number|number[], created_at_start, created_at_end }
 */
function buildMobilQuery(params = {}) {
  const {
    per_page = 10,
    order = "asc",
    page,
    sort,
    q,
    with_kategori,
    filter = {},
  } = params;

  const usp = new URLSearchParams();

  usp.set("per_page", String(per_page));
  usp.set("order", String(order).toLowerCase() === "desc" ? "desc" : "asc");

  if (page != null) usp.set("page", String(page));
  if (sort) usp.set("sort", String(sort));
  if (q) usp.set("q", String(q));

  if (with_kategori != null) {
    // backend menerima 1/0; juga tetap menerima nilai asli jika sudah 1/0
    const val =
      typeof with_kategori === "boolean"
        ? with_kategori
          ? "1"
          : "0"
        : String(with_kategori);
    usp.set("with_kategori", val);
  }

  // filter...
  if (filter && typeof filter === "object") {
    const { status, kategori_id, created_at_start, created_at_end } = filter;

    if (status) usp.set("filter[status]", String(status));

    if (Array.isArray(kategori_id)) {
      kategori_id.forEach((id) => {
        if (id != null) usp.append("filter[kategori_id][]", String(id));
      });
    } else if (kategori_id != null) {
      usp.append("filter[kategori_id][]", String(kategori_id));
    }

    if (created_at_start)
      usp.set("filter[created_at_start]", String(created_at_start));
    if (created_at_end)
      usp.set("filter[created_at_end]", String(created_at_end));
  }

  const qs = usp.toString();
  return qs ? `?${qs}` : "";
}

/**
 * RTK Query API untuk Mobil
 * - List: GET /mobil
 * - Detail: GET /mobil/:id
 * (CRUD lain bisa ditambahkan kemudian)
 */
export const mobilApi = createApi({
  reducerPath: "mobilApi",
  baseQuery: fetchBaseQuery({
    baseUrl: import.meta.env.VITE_API_URL,
    prepareHeaders: (headers, { getState }) => {
      const token = getState()?.auth?.token;
      if (token) headers.set("authorization", `Bearer ${token}`);
      return headers;
    },
  }),
  tagTypes: ["Mobil"],
  endpoints: (builder) => ({
    listMobils: builder.query({
      /**
       * @param {{
       *  per_page?: number,
       *  order?: "asc"|"desc",
       *  page?: number,
       *  sort?: string,
       *  q?: string,
       *  with_kategori?: boolean|0|1,
       *  filter?: {
       *    status?: string,
       *    kategori_id?: number|number[],
       *    created_at_start?: string, // YYYY-MM-DD
       *    created_at_end?: string    // YYYY-MM-DD
       *  }
       * }} params
       */
      query: (params = {}) => {
        const qs = buildMobilQuery(params);
        return { url: `/mobil${qs}`, method: "GET" };
      },
      // Biarkan server mengatur bentuk response; kita cache seluruhnya
      transformResponse: (response) => response,
      providesTags: (result) =>
        result?.data
          ? [
              { type: "Mobil", id: "LIST" },
              ...result.data.map((m) => ({ type: "Mobil", id: m.id })),
            ]
          : [{ type: "Mobil", id: "LIST" }],
      onQueryStarted: async (args, { queryFulfilled }) => {
        try {
          const { data } = await queryFulfilled;
          const total = data?.meta?.total ?? data?.data?.length ?? 0;
          logger.info("Fetch mobil list", { total, params: args });
        } catch (error) {
          logger.error("Fetch mobil list failed", {
            error: error.message,
            params: args,
          });
        }
      },
      keepUnusedDataFor: 60,
    }),

    getMobil: builder.query({
      query: (id) => ({ url: `/mobil/${id}`, method: "GET" }),
      transformResponse: (response) => response,
      providesTags: (result, error, id) => [{ type: "Mobil", id }],
      onQueryStarted: async (id, { queryFulfilled }) => {
        try {
          const { data } = await queryFulfilled;
          logger.info("Fetch mobil detail", {
            id,
            merk: data?.merk,
            model: data?.model,
          });
        } catch (error) {
          logger.error("Fetch mobil detail failed", {
            id,
            error: error.message,
          });
        }
      },
      keepUnusedDataFor: 300,
    }),
  }),
});

export const {
  useListMobilsQuery,
  useLazyListMobilsQuery,
  useGetMobilQuery,
  useLazyGetMobilQuery,
} = mobilApi;

/* ----------------------------- Contoh pemakaian -----------------------------
const { data, isLoading, error } = useListMobilsQuery({
  per_page: 10,
  order: "asc",
  with_kategori: 1,
  filter: {
    status: "tersedia",
    kategori_id: [2, 5],
    created_at_start: "2026-11-01",
    created_at_end: "2026-11-15",
  },
});
---------------------------------------------------------------------------- */
