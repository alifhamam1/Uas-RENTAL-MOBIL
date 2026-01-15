"use client";
/**
 * Smooth Drawer -> Form Transaksi (responsive + shadcn Calendar)
 * - Styling & animasi dipertahankan
 */

import * as React from "react";
import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { motion } from "motion/react";
import { Fingerprint, Calendar as CalendarIcon } from "lucide-react";
import { Label } from "@/components/ui/label";
import { useCreateTransaksiMutation } from "@/features/transaksi/api/transaksiApi";

// ⬇️ shadcn Calendar + Popover
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";

// ----------------- util -----------------
const formatCurrency = (value, locale, currency) => {
  if (typeof value !== "number" || Number.isNaN(value)) return value ?? "-";
  try {
    return new Intl.NumberFormat(locale, {
      style: "currency",
      currency,
      maximumFractionDigits: 0,
    }).format(value);
  } catch {
    return value;
  }
};

const formatReadable = (date, locale = "id-ID") => {
  if (!(date instanceof Date)) return "-";
  return date.toLocaleDateString(locale, {
    year: "numeric",
    month: "short",
    day: "2-digit",
  });
};

const toISODateLocal = (date) => {
  if (!(date instanceof Date)) return "";
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
};

const todayLocal = () => {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d;
};

// ----------------- PriceTag (dibuat responsive) -----------------
function PriceTag({
  price,
  discountedPrice,
  locale = "id-ID",
  currency = "IDR",
}) {
  const effectiveDiscount =
    typeof discountedPrice === "number" ? discountedPrice : price;
  const formattedDiscount = formatCurrency(effectiveDiscount, locale, currency);
  const formattedPrice = formatCurrency(price, locale, currency);

  return (
    <div className="w-full">
      <div className="flex flex-wrap items-center justify-center gap-3 sm:justify-between">
        <div className="flex w-full items-baseline justify-center gap-2 sm:w-auto sm:justify-start">
          <span className="text-4xl font-bold bg-gradient-to-br from-zinc-900 to-zinc-700 dark:from-white dark:to-zinc-300 bg-clip-text text-transparent">
            {formattedDiscount}
          </span>
          <span className="text-lg line-through text-zinc-400 dark:text-zinc-500">
            {formattedPrice}
          </span>
        </div>
        <div className="flex w-full flex-col items-center gap-0.5 sm:w-auto sm:items-start">
          <span className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
            Lifetime access
          </span>
          <span className="text-xs text-zinc-700 dark:text-zinc-300">
            One-time payment
          </span>
        </div>
      </div>
    </div>
  );
}

// ----------------- Animations (as-is) -----------------
const drawerVariants = {
  hidden: {
    y: "100%",
    opacity: 0,
    rotateX: 5,
    transition: { type: "spring", stiffness: 300, damping: 30 },
  },
  visible: {
    y: 0,
    opacity: 1,
    rotateX: 0,
    transition: {
      type: "spring",
      stiffness: 300,
      damping: 30,
      mass: 0.8,
      staggerChildren: 0.07,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: {
    y: 20,
    opacity: 0,
    transition: { type: "spring", stiffness: 300, damping: 30 },
  },
  visible: {
    y: 0,
    opacity: 1,
    transition: { type: "spring", stiffness: 300, damping: 30, mass: 0.8 },
  },
};

// ----------------- Component -----------------
export default function SmoothDrawer({
  title = "KokonutUI - Pro",
  description = "100+ collection of UI Components and templates built for React, Next.js, and Tailwind CSS. Spend no time on design and focus on shipping.",
  primaryButtonText = "Buat Transaksi",
  secondaryButtonText = "Batal",
  triggerLabel = "Open Drawer",
  trigger,
  onSecondaryAction,
  onSuccess, // callback opsional setelah sukses create
  price = 169,
  discountedPrice = 99,
  currency = "IDR",
  locale = "id-ID",
  mobilId, // <-- WAJIB: id mobil dari props
  pelangganId, // opsional: bila admin/staff
}) {
  const [open, setOpen] = React.useState(false);

  // ganti ke Date (bukan string) agar mudah pakai Calendar
  const [startDate, setStartDate] = React.useState(null);
  const [endDate, setEndDate] = React.useState(null);
  const [formError, setFormError] = React.useState("");

  const [createTransaksi, { isLoading }] = useCreateTransaksiMutation();

  const handleSecondaryClick = () => {
    onSecondaryAction?.();
  };

  const validate = () => {
    if (!(startDate instanceof Date) || !(endDate instanceof Date)) {
      setFormError("Tanggal mulai dan tanggal selesai wajib diisi.");
      return false;
    }
    const start = new Date(startDate);
    start.setHours(0, 0, 0, 0);
    const end = new Date(endDate);
    end.setHours(0, 0, 0, 0);

    if (end < start) {
      setFormError(
        "Tanggal selesai tidak boleh lebih awal dari tanggal mulai."
      );
      return false;
    }
    if (!mobilId) {
      setFormError("Mobil tidak valid. (mobil_id kosong)");
      return false;
    }
    setFormError("");
    return true;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    const payload = {
      mobil_id: Number(mobilId),
      tanggal_mulai: toISODateLocal(startDate),
      tanggal_selesai: toISODateLocal(endDate),
      ...(pelangganId ? { pelanggan_id: Number(pelangganId) } : {}),
    };

    try {
      const res = await createTransaksi(payload).unwrap();
      onSuccess?.(res);
      setOpen(false); // tutup drawer setelah sukses
    } catch (err) {
      const msg =
        err?.data?.message ||
        (typeof err?.error === "string"
          ? err.error
          : "Gagal membuat transaksi.");
      setFormError(msg);
    }
  };

  const resolvedTrigger = React.useMemo(() => {
    if (React.isValidElement(trigger)) return trigger;
    return (
      <Button variant="outline" type="button" className="font-semibold">
        {triggerLabel}
      </Button>
    );
  }, [trigger, triggerLabel]);

  // batas minimal hari ini
  const minStart = todayLocal();
  const minEnd = startDate && startDate > minStart ? startDate : minStart;
  const calendarPopoverClass =
    "w-full rounded-2xl border border-border/70 bg-background/95 p-0 shadow-2xl";
  const calendarPopoverStyle = {
    width: "var(--radix-popover-trigger-width)",
  };

  return (
    <Drawer open={open} onOpenChange={setOpen}>
      <DrawerTrigger asChild>{resolvedTrigger}</DrawerTrigger>

      <DrawerContent className="max-w-fit mx-auto p-6 rounded-2xl shadow-xl">
        <motion.div
          variants={drawerVariants}
          initial="hidden"
          animate="visible"
          className="mx-auto w-full max-w-[340px] space-y-6"
        >
          <motion.div variants={itemVariants}>
            <DrawerHeader className="px-0 space-y-2.5">
              <DrawerTitle className="text-2xl font-semibold flex items-center gap-2.5 tracking-tighter">
                <motion.div variants={itemVariants}>
                  <div className="p-1.5 rounded-xl bg-gradient-to-br from-zinc-100 to-zinc-200 dark:from-zinc-800 dark:to-zinc-900 shadow-inner">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-xs font-semibold text-primary">
                      RB
                    </div>
                  </div>
                </motion.div>
                <motion.span variants={itemVariants}>{title}</motion.span>
              </DrawerTitle>
              <motion.div variants={itemVariants}>
                <DrawerDescription className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 tracking-tighter">
                  {description}
                </DrawerDescription>
              </motion.div>
            </DrawerHeader>
          </motion.div>

          {/* Visual tetap, dibuat responsif di dalam PriceTag */}
          <motion.div variants={itemVariants}>
            <PriceTag
              price={price}
              discountedPrice={discountedPrice}
              currency={currency}
              locale={locale}
            />
          </motion.div>

          {/* --- FORM BODY (pakai Calendar) --- */}
          <motion.form
            variants={itemVariants}
            onSubmit={onSubmit}
            className="space-y-3"
          >
            {/* Tanggal Mulai */}
            <div className="space-y-1.5">
              <Label htmlFor="tanggal_mulai">Tanggal Mulai</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    type="button"
                    id="tanggal_mulai"
                    className="w-full justify-between"
                  >
                    <span>
                      {startDate
                        ? formatReadable(startDate, locale)
                        : "Pilih tanggal mulai"}
                    </span>
                    <CalendarIcon className="h-4 w-4 opacity-70" />
                  </Button>
                </PopoverTrigger>
                <PopoverContent
                  align="end"
                  className={calendarPopoverClass}
                  style={calendarPopoverStyle}
                >
                  <Calendar
                    mode="single"
                    selected={startDate || undefined}
                    onSelect={(d) =>
                      d && setStartDate(new Date(d.setHours(0, 0, 0, 0)))
                    }
                    disabled={(date) => {
                      const t = todayLocal();
                      return date < t;
                    }}
                    initialFocus
                    className="h-full w-full flex"
                    classNames={{
                      months:
                        "flex w-full flex-col sm:flex-row space-y-4 sm:space-x-4 sm:space-y-0 flex-1",
                      month: "space-y-4 w-full flex flex-col",
                      table: "w-full h-full border-collapse space-y-1",
                      head_row: "",
                      row: "w-full mt-2",
                    }}
                  />
                </PopoverContent>
              </Popover>
            </div>

            {/* Tanggal Selesai */}
            <div className="space-y-1.5">
              <Label htmlFor="tanggal_selesai">Tanggal Selesai</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    type="button"
                    id="tanggal_selesai"
                    className="w-full justify-between"
                  >
                    <span>
                      {endDate
                        ? formatReadable(endDate, locale)
                        : "Pilih tanggal selesai"}
                    </span>
                    <CalendarIcon className="h-4 w-4 opacity-70" />
                  </Button>
                </PopoverTrigger>
                <PopoverContent
                  align="end"
                  className={calendarPopoverClass}
                  style={calendarPopoverStyle}
                >
                  <Calendar
                    mode="single"
                    selected={endDate || undefined}
                    onSelect={(d) =>
                      d && setEndDate(new Date(d.setHours(0, 0, 0, 0)))
                    }
                    disabled={(date) => {
                      const min = minEnd;
                      return date < min;
                    }}
                    initialFocus
                    className="h-full w-full flex"
                    classNames={{
                      months:
                        "flex w-full flex-col sm:flex-row space-y-4 sm:space-x-4 sm:space-y-0 flex-1",
                      month: "space-y-4 w-full flex flex-col",
                      table: "w-full h-full border-collapse space-y-1",
                      head_row: "",
                      row: "w-full mt-2",
                    }}
                  />
                </PopoverContent>
              </Popover>
              {startDate && !endDate ? (
                <p className="text-xs text-muted-foreground">
                  Pilih tanggal selesai setelah{" "}
                  {formatReadable(startDate, locale)}.
                </p>
              ) : null}
            </div>

            {formError ? (
              <p className="text-sm text-red-600">{formError}</p>
            ) : null}

            {/* Footer tombol - styling & animasi dipertahankan */}
            <DrawerFooter className="flex flex-col gap-3 px-0">
              <div className="w-full">
                <button
                  type="submit"
                  disabled={isLoading}
                  className="group w-full relative overflow-hidden inline-flex items-center justify-center h-11 rounded-xl bg-gradient-to-r from-rose-500 to-pink-500 dark:from-rose-600 dark:to-pink-600 text-white text-sm font-semibold tracking-wide shadow-lg shadow-rose-500/20 transition-all duration-500 hover:shadow-xl hover:shadow-rose-500/30 hover:from-rose-600 hover:to-pink-600 dark:hover:from-rose-500 dark:hover:to-pink-500 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  <motion.span
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-200%]"
                    whileHover={{ x: ["-200%", "200%"] }}
                    transition={{ duration: 1.5, ease: "easeInOut", repeat: 0 }}
                  />
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                    className="relative flex items-center gap-2 tracking-tighter"
                  >
                    {isLoading ? "Memproses..." : primaryButtonText}
                    <motion.div
                      animate={{ rotate: [0, 15, -15, 0], y: [0, -2, 2, 0] }}
                      transition={{
                        duration: 2,
                        ease: "easeInOut",
                        repeat: Number.POSITIVE_INFINITY,
                        repeatDelay: 1,
                      }}
                    >
                      <Fingerprint className="w-4 h-4" />
                    </motion.div>
                  </motion.div>
                </button>
              </div>

              <DrawerClose asChild>
                <Button
                  variant="outline"
                  onClick={handleSecondaryClick}
                  className="w-full h-11 rounded-xl border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-800/80 text-sm font-semibold transition-colors tracking-tighter"
                >
                  {secondaryButtonText}
                </Button>
              </DrawerClose>
            </DrawerFooter>
          </motion.form>
        </motion.div>
      </DrawerContent>
    </Drawer>
  );
}
