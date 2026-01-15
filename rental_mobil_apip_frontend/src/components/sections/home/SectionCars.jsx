import React from "react";
import CarCard from "@/components/cards/car-card";
import Section from "@/components/ui/section";
import { useListMobilsQuery } from "@/features/dashboard/api/mobilApi";
import { LoaderGrid } from "@/components/ui/states/LoaderGrid";
import { ErrorState } from "@/components/ui/states/ErrorState";
import { PaginationBar } from "@/components/ui/pagination/PaginationBar";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer, itemUp } from "@/lib/motion";
import { useNavigate } from "react-router-dom";

const DEFAULT_PER_PAGE = 8;

const SectionCars = () => {
  const [page, setPage] = React.useState(1);
  const navigate = useNavigate();

  const { data, currentData, isLoading, isFetching, isError, error, refetch } =
    useListMobilsQuery(
      {
        per_page: DEFAULT_PER_PAGE,
        order: "asc",
        page,
        with_kategori: 1,
        filter: {},
      },
      {
        refetchOnMountOrArgChange: true,
      }
    );

  // Respons terbaru dari RTK Query (handle juga jika backend membungkus data di dalam "data.data")
  const response = currentData ?? data;

  const items = React.useMemo(() => {
    if (Array.isArray(response?.data)) return response.data;
    if (Array.isArray(response?.data?.data)) return response.data.data;
    return [];
  }, [response]);

  const rawMeta = response?.meta ?? response?.data?.meta;
  const meta = rawMeta
    ? {
        ...rawMeta,
        last_page:
          rawMeta.last_page ?? rawMeta.lastPage ?? rawMeta.total_pages ?? null,
        current_page:
          rawMeta.current_page ??
          rawMeta.currentPage ??
          rawMeta.page ??
          rawMeta?.pagination?.page ??
          null,
      }
    : null;

  const totalPages = meta?.last_page
    ? Number(meta.last_page)
    : items.length
    ? 1
    : 0;
  const currentPage = meta?.current_page ? Number(meta.current_page) : page;

  const goDetail = React.useCallback(
    (c) => navigate(`/list/${c.id}`),
    [navigate]
  );

  // Handler aman untuk berbagai bentuk onChange
  const handleChangePage = (value) => {
    let nextPage = value;

    if (typeof value === "object" && value !== null) {
      // kemungkinan PaginationBar kirim event atau { selected: n }
      if (typeof value.selected === "number") {
        nextPage = value.selected + 1; // beberapa lib pakai 0-based
      } else if (value.target?.value) {
        nextPage = parseInt(value.target.value, 10);
      }
    }

    if (typeof nextPage === "string") {
      nextPage = parseInt(nextPage, 10);
    }

    if (!Number.isNaN(nextPage) && typeof nextPage === "number") {
      const bounded =
        totalPages > 0 ? Math.min(Math.max(1, nextPage), totalPages) : nextPage;
      setPage(bounded);
    }
  };

  // Hanya tampilkan empty state jika benar-benar tidak ada data
  const showEmptyState =
    !isLoading && !isFetching && !isError && items.length === 0;

  return (
    <Section
      id="cars"
      animation="blur-in"
      animationDelay={0.05}
      viewportAmount={0.3}
    >
      <div className="mx-auto max-w-screen-xl px-2 md:px-4 lg:px-8">
        {/* Header */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={staggerContainer(0.08, 0.1)}
          className="relative mx-auto max-w-2xl text-left sm:text-center"
        >
          <div className="relative z-10">
            <motion.h3
              variants={fadeInUp(0)}
              className="font-display mt-2 text-3xl tracking-tight sm:text-4xl md:text-5xl text-primary"
            >
              List Mobil
            </motion.h3>
            <motion.p
              variants={fadeInUp(0.05)}
              className="text-gray-600 mb-8 md:mb-12 text-center w-full max-w-2xl px-4 text-sm mt-3 text-center"
            >
              Buruan Sewa Sekarang
            </motion.p>
          </div>
        </motion.div>

        {/* Content */}
        <div className="relative mt-10 md:mt-12">
          {isLoading ? (
            // Load pertama
            <LoaderGrid count={DEFAULT_PER_PAGE} />
          ) : isError ? (
            <ErrorState
              title="Tidak dapat memuat daftar mobil"
              message={
                error?.data?.message ||
                "Periksa koneksi internet Anda, lalu coba lagi."
              }
              onRetry={refetch}
            />
          ) : showEmptyState ? (
            // Bener-bener kosong (bukan sedang fetching)
            <div className="mx-auto max-w-xl rounded-2xl border bg-white p-10 text-center">
              <h4 className="font-display text-lg">Belum ada mobil tersedia</h4>
              <p className="mt-1 text-sm text-muted-foreground">
                Coba ubah filter atau kembali beberapa saat lagi.
              </p>
            </div>
          ) : (
            <>
              {/* List cards */}
              <motion.ul
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.15 }}
                variants={staggerContainer(0.06, 0.1)}
                className={`grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 ${
                  isFetching ? "opacity-70" : ""
                }`}
              >
                {items.map((car, idx) => (
                  <motion.li key={car.id} variants={itemUp(idx)}>
                    <CarCard car={car} onRent={goDetail} onDetails={goDetail} />
                  </motion.li>
                ))}
              </motion.ul>

              {/* Pagination */}
              {totalPages > 1 && (
                <motion.div
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.2 }}
                  variants={fadeInUp(0.1)}
                >
                  <PaginationBar
                    page={currentPage}
                    totalPages={totalPages}
                    onChange={handleChangePage}
                    className={
                      isFetching ? "opacity-70 pointer-events-none" : ""
                    }
                  />
                </motion.div>
              )}
            </>
          )}
        </div>
      </div>
    </Section>
  );
};

export default SectionCars;
