// src/components/ui/CarCard.jsx
import React from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Car,
  Calendar,
  Cog,
  Fuel,
  Gauge,
  Palette,
  BadgeCheck,
} from "lucide-react";
import PropTypes from "prop-types";

const formatIDR = (n) =>
  typeof n === "number"
    ? new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0,
      }).format(n)
    : "-";

const CarCard = ({
  car,
  className = "",
  onRent,
  onDetails,
  ctaLabel = "Sewa Sekarang",
  showActions = true,
}) => {
  const {
    merk,
    model,
    tahun,
    warna,
    transmisi,
    jenis_bahan_bakar,
    tarif_harian,
    image,
    status,
    is_tersedia,
    kategori,
    links,
  } = car || {};

  const imgSrc = image?.url || links?.image;
  const title = [merk, model].filter(Boolean).join(" ");
  const subtitle = tahun ? `Tahun ${tahun}` : "";
  const isAvailable = is_tersedia ?? status === "Tersedia";

  return (
    <Card
      className={`group relative w-full overflow-hidden rounded-2xl border bg-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg h-[500px] flex flex-col justify-between border-primary/50 ${className}`}
      style={{
        ["--card-shadow"]:
          "color-mix(in oklch, var(--primary) 28%, transparent)",
        boxShadow:
          "0 1px 2px rgba(16,24,40,0.04), 0 12px 40px -12px var(--card-shadow)",
      }}
    >
      {/* Media */}
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-gray-50">
        {imgSrc ? (
          <img
            src={imgSrc}
            alt={`${title} ${subtitle}`}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            loading="lazy"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-muted-foreground">
            <Car className="h-8 w-8" />
          </div>
        )}

        {/* Status badge overlay */}
        <div className="absolute left-3 top-3 flex items-center gap-2">
          <Badge
            className={`rounded-full px-3 py-1 text-xs ${
              isAvailable
                ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200"
                : "bg-rose-50 text-rose-700 ring-1 ring-rose-200"
            }`}
          >
            <span className="inline-flex items-center gap-1">
              <BadgeCheck className="h-3.5 w-3.5" />
              {isAvailable ? "Tersedia" : status || "Tidak Tersedia"}
            </span>
          </Badge>
          {kategori?.nama ? (
            <Badge className="rounded-full bg-primary/10 px-3 py-1 text-xs text-primary ring-1 ring-primary/20">
              {kategori.nama}
            </Badge>
          ) : null}
        </div>
      </div>

      {/* Header */}
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between gap-3">
          <div>
            <CardTitle className="font-display text-lg tracking-tight">
              {title || "Kendaraan"}
            </CardTitle>
            <CardDescription className="mt-0.5 text-sm">
              {subtitle}
            </CardDescription>
          </div>
          <div className="text-right">
            <div className="font-display text-base font-semibold text-primary">
              {formatIDR(tarif_harian)}
            </div>
            <div className="text-xs text-muted-foreground">/ hari</div>
          </div>
        </div>
      </CardHeader>

      {/* Content */}
      <CardContent className="pt-2">
        {/* Badges line */}
        <div className="flex flex-wrap gap-2">
          {transmisi ? (
            <Badge className="rounded-full bg-primary/10 px-2.5 py-1 text-xs text-primary ring-1 ring-primary/20">
              <span className="inline-flex items-center gap-1.5">
                <Cog className="h-3.5 w-3.5" />
                {transmisi}
              </span>
            </Badge>
          ) : null}
          {jenis_bahan_bakar ? (
            <Badge className="rounded-full bg-primary/10 px-2.5 py-1 text-xs text-primary ring-1 ring-primary/20">
              <span className="inline-flex items-center gap-1.5">
                <Fuel className="h-3.5 w-3.5" />
                {jenis_bahan_bakar}
              </span>
            </Badge>
          ) : null}
          {warna ? (
            <Badge className="rounded-full bg-primary/10 px-2.5 py-1 text-xs text-primary ring-1 ring-primary/20">
              <span className="inline-flex items-center gap-1.5">
                <Palette className="h-3.5 w-3.5" />
                {warna}
              </span>
            </Badge>
          ) : null}
          {tahun ? (
            <Badge className="rounded-full bg-primary/10 px-2.5 py-1 text-xs text-primary ring-1 ring-primary/20">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5" />
                {tahun}
              </span>
            </Badge>
          ) : null}
        </div>

        {/* Detail specs */}
        <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
          <div className="flex items-center gap-2 text-foreground/80">
            <Car className="h-4 w-4 text-primary" />
            <span className="truncate">{kategori?.nama || "Kendaraan"}</span>
          </div>
          <div className="flex items-center gap-2 text-foreground/80">
            <Cog className="h-4 w-4 text-primary" />
            <span className="truncate">{transmisi || "-"}</span>
          </div>
          <div className="flex items-center gap-2 text-foreground/80">
            <Fuel className="h-4 w-4 text-primary" />
            <span className="truncate">{jenis_bahan_bakar || "-"}</span>
          </div>
          {/* Opsional: Odometer bila tersedia di API di masa depan */}
          <div className="flex items-center gap-2 text-foreground/80">
            <Gauge className="h-4 w-4 text-primary" />
            <span className="truncate">
              {status || (isAvailable ? "Tersedia" : "Tidak tersedia")}
            </span>
          </div>
        </div>
      </CardContent>

      {/* Footer */}
      {showActions && (
        <CardFooter className="flex items-center gap-2">
          <Button
            className="flex-1"
            onClick={() => onRent?.(car)}
            disabled={!isAvailable}
          >
            {ctaLabel}
          </Button>
          <Button
            variant="outline"
            className="flex-1"
            onClick={() => onDetails?.(car)}
          >
            Detail
          </Button>
        </CardFooter>
      )}
    </Card>
  );
};

CarCard.propTypes = {
  car: PropTypes.shape({
    id: PropTypes.number,
    kategori_id: PropTypes.number,
    merk: PropTypes.string,
    model: PropTypes.string,
    tahun: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
    warna: PropTypes.string,
    transmisi: PropTypes.string,
    jenis_bahan_bakar: PropTypes.string,
    tarif_harian: PropTypes.number,
    image: PropTypes.shape({ url: PropTypes.string }),
    status: PropTypes.string,
    is_tersedia: PropTypes.bool,
    created_at: PropTypes.string,
    updated_at: PropTypes.any,
    kategori: PropTypes.shape({
      id: PropTypes.number,
      nama: PropTypes.string,
    }),
    links: PropTypes.shape({
      self: PropTypes.string,
      image: PropTypes.string,
    }),
  }).isRequired,
  className: PropTypes.string,
  onRent: PropTypes.func,
  onDetails: PropTypes.func,
  ctaLabel: PropTypes.string,
  showActions: PropTypes.bool,
};

export default CarCard;

/* Contoh pemakaian:
import CarCard from "@/components/ui/CarCard";

const data = {
  id: 4,
  kategori_id: 5,
  merk: "Isuzu",
  model: "Traga",
  tahun: 2016,
  warna: "krem",
  transmisi: "Otomatis",
  jenis_bahan_bakar: "Bensin",
  tarif_harian: 234873,
  image: { url: "https://picsum.photos/seed/isuzu-traga-2016-w-1258-he/800/600" },
  status: "Tersedia",
  is_tersedia: true,
  kategori: { id: 5, nama: "Pickup" },
  links: {
    self: "http://localhost:8000/api/mobil/4",
    image: "https://picsum.photos/seed/isuzu-traga-2016-w-1258-he/800/600",
  },
};

<CarCard
  car={data}
  onRent={(c) => console.log("RENT", c)}
  onDetails={(c) => console.log("DETAIL", c)}
/>;
*/
