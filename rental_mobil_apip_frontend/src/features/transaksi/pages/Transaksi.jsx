import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  useListTransaksiQuery,
  useGetTransaksiQuery,
} from "@/features/transaksi/api/transaksiApi";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PaginationBar } from "@/components/ui/pagination/PaginationBar";
import {
  AlertTriangle,
  Car,
  User,
  CreditCard,
  Calendar,
  Clock,
  FileText,
} from "lucide-react";
import Navbar from "@/components/ui/navbar";

const PER_PAGE = 6;

const statusIntent = {
  Aktif: "bg-emerald-100 text-emerald-700 ring-emerald-200",
  Pending: "bg-amber-100 text-amber-700 ring-amber-200",
  Selesai: "bg-sky-100 text-sky-700 ring-sky-200",
  Batal: "bg-rose-100 text-rose-700 ring-rose-200",
};

const paymentIntent = {
  Sukses: "text-emerald-600",
  Tertunda: "text-amber-600",
  Gagal: "text-rose-600",
};

const formatCurrency = (value) =>
  typeof value === "number"
    ? new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0,
      }).format(value)
    : "-";

const formatDate = (value, withTime = false) => {
  if (!value) return "-";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleString("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    ...(withTime ? { hour: "2-digit", minute: "2-digit" } : {}),
  });
};

export const Transaksi = () => {
  const [page, setPage] = React.useState(1);
  const [selectedId, setSelectedId] = React.useState(null);

  const { data, isLoading, isFetching, isError, error, refetch } =
    useListTransaksiQuery({
      page,
      per_page: PER_PAGE,
      order: "desc",
      with_payment: 1,
      with_pelanggan: 1,
      with_mobil: 1,
    });

  const {
    data: detailData,
    isFetching: isDetailFetching,
    isLoading: isDetailLoading,
  } = useGetTransaksiQuery(
    selectedId
      ? `${selectedId}?with_payment=1&with_pelanggan=1&with_mobil=1`
      : undefined,
    { skip: !selectedId }
  );

  const rows = data?.data ?? [];
  const meta = data?.meta;
  const totalPages = meta?.last_page ?? 1;

  React.useEffect(() => {
    if (rows.length === 0) {
      setSelectedId(null);
      return;
    }
    setSelectedId((prev) => {
      if (prev && rows.some((row) => row.id === prev)) return prev;
      return rows[0].id;
    });
  }, [rows]);

  const selected = rows.find((row) => row.id === selectedId);
  const detail = detailData?.data ?? selected;
  const detailPayment = detail?.payment;
  const detailPelanggan = detail?.pelanggan;
  const detailMobil = detail?.mobil;
  const isDetailSkeleton = isDetailLoading && !detail;

  const renderRows = () => {
    if (isLoading) {
      return Array.from({ length: PER_PAGE }).map((_, idx) => (
        <tr key={`skeleton-${idx}`} className="animate-pulse border-b">
          <td className="px-4 py-4">
            <div className="h-4 w-12 rounded bg-slate-200" />
          </td>
          <td className="px-4 py-4">
            <div className="h-4 w-24 rounded bg-slate-200" />
          </td>
          <td className="px-4 py-4">
            <div className="h-4 w-24 rounded bg-slate-200" />
          </td>
          <td className="px-4 py-4">
            <div className="h-4 w-20 rounded bg-slate-200" />
          </td>
          <td className="px-4 py-4">
            <div className="h-4 w-28 rounded bg-slate-200" />
          </td>
          <td className="px-4 py-4">
            <div className="h-6 w-16 rounded-full bg-slate-200" />
          </td>
        </tr>
      ));
    }

    if (!rows.length) {
      return (
        <tr>
          <td
            colSpan={6}
            className="px-4 py-10 text-center text-sm text-muted-foreground"
          >
            Tidak ada data transaksi untuk filter saat ini.
          </td>
        </tr>
      );
    }

    return rows.map((row) => {
      const active = row.id === selectedId;
      return (
        <tr
          key={row.id}
          onClick={() => setSelectedId(row.id)}
          className={`cursor-pointer border-b transition ${
            active ? "bg-primary/5" : "hover:bg-muted/50"
          }`}
        >
          <td className="px-4 py-3 text-sm font-semibold text-foreground">{`#${row.id}`}</td>
          <td className="px-4 py-3 text-sm">
            {row.pelanggan?.nama_lengkap ?? row.pelanggan_id ?? "-"}
          </td>
          <td className="px-4 py-3 text-sm">
            {formatDate(row.tanggal_mulai)} - {formatDate(row.tanggal_selesai)}
          </td>
          <td className="px-4 py-3 text-sm">{row.jumlah_hari ?? "-"}</td>
          <td className="px-4 py-3 text-sm font-medium">
            {formatCurrency(row.total_biaya ?? row.tarif_harian_saat_sewa)}
          </td>
          <td className="px-4 py-3 text-right">
            <Badge
              className={`px-3 py-1 text-xs font-semibold ring-1 ring-inset ${
                statusIntent[row.status] ??
                "bg-slate-100 text-slate-700 ring-slate-200"
              }`}
            >
              {row.status ?? "Tidak diketahui"}
            </Badge>
          </td>
        </tr>
      );
    });
  };

  return (
    <div className="flex flex-col w-screen min-h-screen items-start justify-start overflow-x-hidden relative space-y-2 md:space-y-4 lg:space-y-8">
      <Navbar />
      <div className="mx-auto w-full max-w-6xl px-4 py-6 md:py-10 space-y-6 mt-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-2"
        >
          <h1 className="text-3xl font-semibold tracking-tight">Transaksi</h1>
          <p className="text-sm text-muted-foreground">
            Pantau seluruh transaksi penyewaan beserta status pembayaran secara
            real-time.
          </p>
        </motion.div>

        {isError ? (
          <Card className="border-red-200 bg-red-50">
            <CardContent className="flex items-center gap-4 py-6">
              <AlertTriangle className="h-5 w-5 text-red-500" />
              <div className="flex-1">
                <p className="text-sm font-semibold text-red-600">
                  Gagal memuat data transaksi
                </p>
                <p className="text-sm text-red-500">
                  {error?.data?.message ??
                    "Coba periksa koneksi Anda lalu ulangi kembali."}
                </p>
              </div>
              <Button variant="outline" onClick={() => refetch()}>
                Coba lagi
              </Button>
            </CardContent>
          </Card>
        ) : null}

        <div className="grid gap-6 lg:grid-cols-[1.8fr,1fr]">
          <Card className="overflow-hidden border border-slate-200/80 shadow-sm">
            <CardHeader className="border-b bg-muted/30">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <CardTitle className="text-lg">Daftar Transaksi</CardTitle>
                  <CardDescription className="text-xs">
                    Klik salah satu baris untuk melihat detail billing
                  </CardDescription>
                </div>
                {isFetching && !isLoading ? (
                  <span className="text-xs text-muted-foreground">
                    Memperbarui data...
                  </span>
                ) : null}
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <div className="relative w-full overflow-x-auto">
                <table className="min-w-full divide-y divide-muted/60 text-sm">
                  <thead>
                    <tr className="bg-muted/40 text-xs uppercase tracking-wide text-muted-foreground">
                      <th className="px-4 py-3 text-left font-semibold">ID</th>
                      <th className="px-4 py-3 text-left font-semibold">
                        Pelanggan
                      </th>
                      <th className="px-4 py-3 text-left font-semibold">
                        Periode
                      </th>
                      <th className="px-4 py-3 text-left font-semibold">
                        Hari
                      </th>
                      <th className="px-4 py-3 text-left font-semibold">
                        Total
                      </th>
                      <th className="px-4 py-3 text-right font-semibold">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-muted/40">
                    {renderRows()}
                  </tbody>
                </table>
              </div>
              <PaginationBar
                page={page}
                totalPages={totalPages}
                onChange={(p) => setPage(p)}
                className="pb-6"
              />
            </CardContent>
          </Card>

          <AnimatePresence mode="wait">
            {selected ? (
              <motion.div
                key={selected.id}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 30 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              >
                <Card className="relative overflow-hidden border border-slate-200/80 shadow-md">
                  <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-sky-500 via-violet-500 to-emerald-500" />
                  <CardHeader className="pb-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <CardTitle className="text-lg">
                          Invoice #{detail?.id}
                        </CardTitle>
                        <CardDescription className="flex items-center gap-2 text-xs">
                          <FileText className="h-3.5 w-3.5" />
                          {detail?.links?.self || "Transaksi penyewaan kendaraan"}
                        </CardDescription>
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge
                          className={`text-xs font-semibold ring-1 ring-inset ${
                            statusIntent[detail?.status] ??
                            "bg-slate-100 text-slate-700 ring-slate-200"
                          }`}
                        >
                          {detail?.status || "Tidak diketahui"}
                        </Badge>
                        {detailPayment ? (
                          <Badge
                            variant="outline"
                            className={`text-xs font-semibold ${
                              paymentIntent[detailPayment.status] ?? ""
                            }`}
                          >
                            {detailPayment.status}
                          </Badge>
                        ) : null}
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    {isDetailSkeleton ? (
                      <div className="space-y-3">
                        <div className="h-4 w-40 animate-pulse rounded bg-muted" />
                        <div className="h-4 w-28 animate-pulse rounded bg-muted" />
                        <div className="h-32 animate-pulse rounded-xl bg-muted/80" />
                      </div>
                    ) : (
                      <>
                        <section className="grid gap-3 rounded-xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-4 text-slate-50 shadow-inner">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2 text-sm">
                              <Calendar className="h-4 w-4 text-slate-200" />
                              <span className="uppercase tracking-wide text-xs text-slate-300">
                                Periode Sewa
                              </span>
                            </div>
                            <Badge variant="secondary" className="bg-white/10">
                              {detail?.jumlah_hari || "-"} hari
                            </Badge>
                          </div>
                          <p className="text-sm font-semibold">
                            {formatDate(detail?.tanggal_mulai)} -{" "}
                            {formatDate(detail?.tanggal_selesai)}
                          </p>
                          <p className="text-xs text-slate-300">
                            Dibuat: {formatDate(detail?.created_at, true)} | Diupdate:{" "}
                            {formatDate(detail?.updated_at, true)}
                          </p>
                        </section>

                        <section className="grid gap-3 md:grid-cols-2">
                          <div className="rounded-xl border border-slate-200/80 p-3 shadow-sm">
                            <div className="flex items-center gap-2 text-xs uppercase text-muted-foreground">
                              <User className="h-4 w-4" />
                              Pelanggan
                            </div>
                            <p className="mt-1 text-sm font-semibold">
                              {detailPelanggan?.nama_lengkap ||
                                `#${detail?.pelanggan_id}`}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {detailPelanggan?.email || "Email belum tersedia"}
                            </p>
                          </div>
                          <div className="rounded-xl border border-slate-200/80 p-3 shadow-sm">
                            <div className="flex items-center gap-2 text-xs uppercase text-muted-foreground">
                              <Car className="h-4 w-4" />
                              Kendaraan
                            </div>
                            <p className="mt-1 text-sm font-semibold">
                              {detailMobil
                                ? `${detailMobil.merk} ${detailMobil.model}`
                                : `Mobil #${detail?.mobil_id}`}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {detailMobil?.nomor_polisi
                                ? `Plat ${detailMobil.nomor_polisi}`
                                : "No plat belum tersedia"}
                            </p>
                          </div>
                        </section>

                        <section className="rounded-xl border border-slate-200/80 bg-white p-3 shadow-sm">
                          <div className="flex items-center justify-between text-xs uppercase text-muted-foreground">
                            <span className="flex items-center gap-2">
                              <CreditCard className="h-4 w-4" />
                              Rincian Biaya
                            </span>
                            <span className="text-[11px] text-muted-foreground">
                              Tarif terkunci saat sewa
                            </span>
                          </div>
                          <div className="mt-3 space-y-2 text-sm">
                            <div className="flex items-center justify-between">
                              <span>
                                Tarif harian x {detail?.jumlah_hari || 0} hari
                              </span>
                              <span className="font-semibold">
                                {formatCurrency(
                                  (detail?.tarif_harian_saat_sewa || 0) *
                                    (detail?.jumlah_hari || 0)
                                )}
                              </span>
                            </div>
                            <div className="flex items-center justify-between text-xs text-muted-foreground">
                              <span>Tarif per hari</span>
                              <span>
                                {formatCurrency(detail?.tarif_harian_saat_sewa)}
                              </span>
                            </div>
                            <div className="flex items-center justify-between pt-2 text-base font-semibold">
                              <span>Total tagihan</span>
                              <span>{formatCurrency(detail?.total_biaya)}</span>
                            </div>
                          </div>
                        </section>

                        <section className="rounded-xl border border-dashed border-muted bg-muted/40 p-3">
                          <div className="flex items-center justify-between text-xs uppercase text-muted-foreground">
                            <span className="flex items-center gap-2">
                              <Clock className="h-4 w-4" />
                              Pembayaran
                            </span>
                            {isDetailFetching ? (
                              <span className="text-[11px] text-muted-foreground">
                                Memuat detail...
                              </span>
                            ) : null}
                          </div>
                          {detailPayment ? (
                            <div className="mt-3 space-y-1 text-sm">
                              <div className="flex items-center justify-between">
                                <span className="font-semibold">
                                  {detailPayment.metode_pembayaran}
                                </span>
                                <Badge
                                  variant="outline"
                                  className={`text-xs ${
                                    paymentIntent[detailPayment.status] ?? ""
                                  }`}
                                >
                                  {detailPayment.status}
                                </Badge>
                              </div>
                              <p className="text-sm font-semibold">
                                {formatCurrency(detailPayment.jumlah)}
                              </p>
                              <p className="text-xs text-muted-foreground">
                                Dibayar pada{" "}
                                {formatDate(detailPayment.waktu_pembayaran, true)}
                              </p>
                            </div>
                          ) : (
                            <p className="mt-3 text-sm text-muted-foreground">
                              Belum ada catatan pembayaran.
                            </p>
                          )}
                        </section>
                      </>
                    )}

                    <Button variant="outline" className="w-full" disabled>
                      Kelola Transaksi (coming soon)
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ) : (
              <motion.div
                key="empty-detail"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="flex min-h-[200px] items-center justify-center rounded-2xl border border-dashed border-muted text-sm text-muted-foreground"
              >
                Pilih transaksi untuk melihat detail billing.
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
