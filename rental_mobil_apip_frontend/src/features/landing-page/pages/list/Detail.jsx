"use client";

import React from "react";
import { useParams, Link } from "react-router-dom";
import { useGetMobilQuery } from "@/features/dashboard/api/mobilApi";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import SmoothDrawer from "@/components/kokonutui/smooth-drawer";
import {
  Star,
  MapPin,
  Clock,
  ShieldCheck,
  Wifi,
  Users,
  Snowflake,
  Car as CarIcon,
  BadgeCheck,
  AlertTriangle,
} from "lucide-react";

/* ---------- helpers ---------- */
const formatIDR = (n) =>
  typeof n === "number"
    ? new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0,
      }).format(n)
    : "-";

const fallbackImg =
  "https://images.unsplash.com/photo-1542362567-b07e54358753?q=80&w=1200&auto=format&fit=crop";

/* ---------- FALLBACK CONSTANTS ---------- */
const FALLBACK_LOCATION = {
  label: "Surakarta — Adi Soemarmo Airport",
  address: "Jl. Bandara Adi Soemarmo, Boyolali, Jawa Tengah 57323",
  openingDays: "Monday – Friday",
  openingHours: "08:00 AM – 17:00 PM",
  center: { lat: -7.5666, lon: 110.816 },
};

const FALLBACK_CAR = (id) => ({
  id: Number(id) || 0,
  kategori_id: 3,
  merk: "Mercedes",
  model: "A200",
  tahun: 2024,
  warna: "nila",
  transmisi: "Manual",
  jenis_bahan_bakar: "Listrik",
  tarif_harian: 777765,
  image: {
    url: "https://picsum.photos/seed/mercedes-a200-2024-f-1249-qz/800/600",
  },
  status: "Tersedia",
  is_tersedia: true,
  links: {
    self: "https://api.alifhamam.informatika24b1.com/api/mobil/7",
    image: "https://picsum.photos/seed/mercedes-a200-2024-f-1249-qz/800/600",
  },
});

/* ---------- tiny presentational parts ---------- */

const RateChip = ({ value = 4.9, label = "Excellent", reviews = 276 }) => (
  <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs text-primary ring-1 ring-primary/20">
    <span className="inline-flex items-center gap-1">
      <Star className="h-3.5 w-3.5 fill-current" />
      {value.toFixed(1)}
    </span>
    <span className="text-foreground/80">{label}</span>
    <span className="text-foreground/60">({reviews} reviews)</span>
  </div>
);

const Feature = ({ icon, label }) => (
  <div className="inline-flex items-center gap-2 text-sm text-muted-foreground">
    <span className="text-primary">{icon}</span>
    <span>{label}</span>
  </div>
);

const Amenity = ({ label }) => (
  <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-3 py-1 text-xs text-primary ring-1 ring-primary/20">
    <BadgeCheck className="h-3.5 w-3.5" />
    {label}
  </span>
);

/* ---------- StaticMap dengan fallback berantai ---------- */

function bboxFromCenter(lat, lon, dLat = 0.08, dLon = 0.12) {
  return {
    west: lon - dLon,
    south: lat - dLat,
    east: lon + dLon,
    north: lat + dLat,
  };
}

function buildStaticMapSources(lat, lon, size = "600x300") {
  // sumber 1: openstreetmap.de (yang error di environment kamu)
  const src1 = `https://staticmap.openstreetmap.de/staticmap.php?center=${lat},${lon}&zoom=12&size=${size}&markers=${lat},${lon},lightblue1`;
  // sumber 2: osmsurround (OSM static map alternatif)
  const src2 = `https://staticmap.osmsurround.org/staticmap.php?center=${lat},${lon}&zoom=12&size=${size}&markers=${lon},${lat},ltblu-pushpin`;

  return [src1, src2];
}

const StaticMap = ({ lat, lon }) => {
  const [idx, setIdx] = React.useState(0);
  const sources = React.useMemo(
    () => buildStaticMapSources(lat, lon),
    [lat, lon]
  );

  // Jika semua img gagal -> pakai embed iframe
  if (idx >= sources.length) {
    const bb = bboxFromCenter(lat, lon);
    const embed = `https://www.openstreetmap.org/export/embed.html?bbox=${bb.west},${bb.south},${bb.east},${bb.north}&layer=mapnik&marker=${lat},${lon}`;
    return (
      <iframe
        title="OSM Map"
        src={embed}
        className="h-[300px] w-full border-0"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    );
  }

  return (
    <img
      src={sources[idx]}
      alt="Map of Surakarta, Indonesia"
      className="h-full w-full object-cover"
      onError={() => setIdx((i) => i + 1)}
      loading="lazy"
    />
  );
};

/* ---------- page ---------- */

export const Detail = () => {
  const { id } = useParams();

  // Ambil dari API
  const {
    data: apiResponse,
    isLoading,
    isError,
  } = useGetMobilQuery(String(id), {
    skip: !id,
  });

  // Response getMobil: { data: {...} } (lihat transformResponse di mobilApi)
  const apiData = apiResponse?.data ?? apiResponse ?? null;

  // Pakai API bila ada, jika kosong gunakan fallback
  const car =
    apiData && Object.keys(apiData || {}).length ? apiData : FALLBACK_CAR(id);

  // derivations
  const title = [car?.merk, car?.model].filter(Boolean).join(" ") || "Car";
  const subtitle = car?.lokasi_label || car?.lokasi || FALLBACK_LOCATION.label;
  const imgSrc = car?.image?.url || car?.links?.image || fallbackImg;
  const price =
    typeof car?.tarif_harian === "number"
      ? car.tarif_harian
      : FALLBACK_CAR(id).tarif_harian;
  const discountPct = 20;
  const saveAmount = Math.round((price || 0) * (discountPct / 100));
  const discountedPriceValue = Math.max(price - saveAmount, 0);
  const mapCenter = FALLBACK_LOCATION.center;

  if (isLoading) {
    return (
      <div className="mx-auto w-full max-w-6xl px-4 py-8">
        <div className="animate-pulse space-y-4">
          <div className="h-10 w-56 rounded-lg bg-slate-200" />
          <div className="h-64 rounded-2xl bg-slate-200" />
          <div className="h-64 rounded-2xl bg-slate-200" />
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-6 md:py-10">
      {isError && (
        <div className="mb-4 inline-flex w-full items-start gap-2 rounded-md border border-amber-200 bg-amber-50 px-3 py-2 text-amber-800">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
          <p className="text-sm">
            Gagal memuat data dari server. Menampilkan data default.
          </p>
        </div>
      )}

      {/* top tabs */}
      <div className="mb-4 flex items-center justify-end">
        <Tabs defaultValue="info" className="w-auto">
          <TabsList className="rounded-full bg-slate-100 p-1">
            <TabsTrigger
              value="info"
              className="rounded-full px-4 data-[state=active]:bg-primary data-[state=active]:text-white"
            >
              Info and price
            </TabsTrigger>
            <TabsTrigger
              value="ratings"
              className="rounded-full px-4 data-[state=active]:bg-primary data-[state=active]:text-white"
            >
              Guest Ratings
            </TabsTrigger>
            <TabsTrigger
              value="location"
              className="rounded-full px-4 data-[state=active]:bg-primary data-[state=active]:text-white"
            >
              Location
            </TabsTrigger>
          </TabsList>
          <TabsContent value="info" />
          <TabsContent value="ratings" />
          <TabsContent value="location" />
        </Tabs>
      </div>

      {/* Car Details */}
      <Card className="overflow-hidden border-primary/20">
        <CardHeader className="pb-0">
          <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
            <CardTitle className="text-2xl md:text-3xl">
              {title || "White Jaguar XF 2 Car"}
            </CardTitle>
            <div className="flex items-center gap-3">
              <Badge className="rounded-full bg-rose-100 px-3 py-1 text-rose-600 ring-1 ring-rose-200">
                <span className="font-semibold">{discountPct}% OFF</span>
                <span className="ml-2 text-rose-500/70">
                  Save {formatIDR(saveAmount)}
                </span>
              </Badge>
              <div className="text-right">
                <div className="text-3xl font-bold leading-none">
                  {formatIDR(price)}
                </div>
                <div className="text-xs text-muted-foreground">/ hari</div>
              </div>
              <SmoothDrawer
                trigger={<Button className="ml-1">PAY NOW</Button>}
                title={`Pesan ${title}`}
                description={`Isi tanggal mulai dan selesai untuk menyewa ${title}.`}
                price={price}
                discountedPrice={discountedPriceValue}
                currency="IDR"
                locale="id-ID"
                mobilId={car?.id}
              />
            </div>
          </div>
          <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>
          <div className="mt-3">
            <RateChip />
          </div>
        </CardHeader>

        <CardContent className="pt-6 ">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
            {/* image */}
            <div className="md:col-span-5">
              <div className="relative overflow-hidden rounded-xl bg-slate-50 ring-1 ring-slate-200">
                <img
                  src={imgSrc}
                  alt={title}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            {/* details */}
            <div className="md:col-span-7">
              <div className="space-y-4">
                <div className="text-sm font-medium text-foreground/80">
                  Popular Service
                </div>
                {/* small icons line */}
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                  <Feature
                    icon={<CarIcon className="h-4 w-4" />}
                    label="Parking"
                  />
                  <Feature
                    icon={<Users className="h-4 w-4" />}
                    label="4 Seat"
                  />
                  <Feature
                    icon={<Snowflake className="h-4 w-4" />}
                    label="AC Control"
                  />
                  <Feature icon={<Wifi className="h-4 w-4" />} label="Wi-Fi" />
                </div>

                {/* car attributes chips */}
                <div className="flex flex-wrap gap-2 pt-1">
                  {car?.transmisi && <Amenity label={car.transmisi} />}
                  {car?.jenis_bahan_bakar && (
                    <Amenity label={car.jenis_bahan_bakar} />
                  )}
                  {car?.warna && <Amenity label={car.warna} />}
                  {car?.tahun && <Amenity label={`Tahun ${car.tahun}`} />}
                  {car?.kategori?.nama && <Amenity label={car.kategori.nama} />}
                </div>

                {/* policy/amenities row */}
                <div className="mt-3 flex flex-wrap gap-2">
                  <Amenity label="Amendments" />
                  <Amenity label="Theft protection" />
                  <Amenity label="Collision Damage Waiver" />
                </div>

                {/* status line */}
                <div className="mt-4 inline-flex items-center gap-2 rounded-md bg-slate-50 px-3 py-2 text-sm ring-1 ring-slate-200">
                  <ShieldCheck className="h-4 w-4 text-primary" />
                  <span className="text-foreground/70">
                    {car?.status ||
                      (car?.is_tersedia ? "Tersedia" : "Tidak tersedia")}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Supplier Location */}
      <Card className="mt-6 border-primary/20">
        <CardHeader>
          <CardTitle className="text-xl">Supplier Location</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
            {/* left info */}
            <div className="space-y-6 md:col-span-7">
              <div className="flex items-start gap-3">
                <div className="mt-1 rounded-full bg-primary/10 p-2 text-primary ring-1 ring-primary/20">
                  <MapPin className="h-4 w-4" />
                </div>
                <div>
                  <div className="font-medium">Pick Up & Drop Off</div>
                  <div className="text-sm text-muted-foreground">
                    {subtitle}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {FALLBACK_LOCATION.address}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="mt-1 rounded-full bg-primary/10 p-2 text-primary ring-1 ring-primary/20">
                  <Clock className="h-4 w-4" />
                </div>
                <div>
                  <div className="font-medium">Opening hours</div>
                  <div className="text-sm text-muted-foreground">
                    {FALLBACK_LOCATION.openingDays}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {FALLBACK_LOCATION.openingHours}
                  </div>
                </div>
              </div>
            </div>

            {/* right map */}
            <div className="md:col-span-5">
              <div className="relative overflow-hidden rounded-xl ring-1 ring-slate-200">
                {/* IMG dengan fallback ke EMBED */}
                <StaticMap lat={mapCenter.lat} lon={mapCenter.lon} />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-center p-3">
                  <div className="pointer-events-auto">
                    <Button
                      asChild
                      variant="secondary"
                      className="rounded-full"
                    >
                      <a
                        href={`https://www.openstreetmap.org/#map=12/${mapCenter.lat}/${mapCenter.lon}`}
                        target="_blank"
                        rel="noreferrer"
                      >
                        SHOW ON MAP
                      </a>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* back link */}
          <div className="mt-6 text-sm text-muted-foreground">
            <Link to="/" className="hover:text-primary">
              ← Kembali ke daftar mobil
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
