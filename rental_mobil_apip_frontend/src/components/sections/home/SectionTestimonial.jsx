// src/sections/SectionTestimonial.jsx
import Section from "@/components/ui/section";
import React from "react";
import KineticTestimonial from "@/components/ui/kinetic-testimonials";

const testimonials = [
  {
    name: "Rani Putri",
    handle: "@rani.putri",
    review:
      "★★★★★ Mobil bersih, AC dingin, admin responsif. Proses lepas kunci super cepat di Bandara Soetta. Recommended!",
    avatar:
      "https://images.unsplash.com/photo-1531123414780-f742eb2ee0d8?q=80&w=100&auto=format&fit=crop",
  },
  {
    name: "Bima Nugraha",
    handle: "@bima_ngrh",
    review:
      "★★★★★ Driver on-time dan sopan, perjalanan Jakarta–Bandung aman dan nyaman. Harga transparan tanpa biaya tersembunyi.",
    avatar:
      "https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?q=80&w=100&auto=format&fit=crop",
  },
  {
    name: "Aulia Safitri",
    handle: "@auliasaf",
    review:
      "★★★★☆ Booking malam, mobil diantar pagi-pagi tepat waktu. Armada baru, wangi, dan irit BBM. Pasti repeat!",
    avatar:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=100&auto=format&fit=crop",
  },
  {
    name: "Yoga Pratama",
    handle: "@yoga.drive",
    review:
      "★★★★★ Mudik lancar! Dapat child seat gratis dan sopir hafal rute tol. CS 24/7 sangat membantu.",
    avatar:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=100&auto=format&fit=crop",
  },
  {
    name: "Nadya Karim",
    handle: "@nadya_karim",
    review:
      "★★★★★ Lepas kunci 3 hari di Bali. Check-in/out cepat, deposit langsung balik. Unit matic mulus banget.",
    avatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=100&auto=format&fit=crop",
  },
  {
    name: "Rafael Adrian",
    handle: "@rafa_adrian",
    review:
      "★★★★☆ Pickup/Drop-off di hotel tepat waktu. Fitur tracking driver real-time bikin tenang nunggu.",
    avatar:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=100&auto=format&fit=crop",
  },
  {
    name: "Citra Mahesa",
    handle: "@citramahe",
    review:
      "★★★★★ Ada asuransi, unit dicek menyeluruh sebelum jalan. Admin detail jelaskan syarat dan biaya. Mantap!",
    avatar:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=100&auto=format&fit=crop",
  },
  {
    name: "Dimas Hidayat",
    handle: "@dimas_hd",
    review:
      "★★★★★ Harga sesuai aplikasi, tanpa ‘biaya titipan’. Driver ramah, membantu loading barang event kantor.",
    avatar:
      "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?q=80&w=100&auto=format&fit=crop",
  },
  {
    name: "Mega Lestari",
    handle: "@mega.lst",
    review:
      "★★★★★ Antar-jemput bandara YIA tanpa drama. MPV luas, kursi nyaman. Anak-anak tidur nyenyak sepanjang jalan.",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100&auto=format&fit=crop",
  },
  {
    name: "Farhan Akbar",
    handle: "@farhan.akb",
    review:
      "★★★★☆ Aplikasi mudah dipakai, kalender booking jelas. Verifikasi cepat dan pembayaran banyak opsi.",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=100&auto=format&fit=crop",
  },
  {
    name: "Tania Wijaya",
    handle: "@taniawj",
    review:
      "★★★★★ Road trip Malang–Bromo smooth. Sopir sangat berpengalaman, rute wisata diatur rapi.",
    avatar:
      "https://images.unsplash.com/photo-1557053910-d9eadeed1c58?q=80&w=100&auto=format&fit=crop",
  },
  {
    name: "Hafidz Ramdhan",
    handle: "@hafidzram",
    review:
      "★★★★★ Mobil baru < 20rb km, interior rapi. Klaim overtime jelas di awal—nggak ada kejutan di akhir.",
    avatar:
      "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?q=80&w=100&auto=format&fit=crop",
  },
  {
    name: "Selvi Anindya",
    handle: "@selvian",
    review:
      "★★★★★ Dikasih upgrade unit gratis karena stok penuh. Layanan after-sales juga sigap. Love it!",
    avatar:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=100&auto=format&fit=crop",
  },
  {
    name: "Kevin Hartanto",
    handle: "@kevinhart",
    review:
      "★★★★☆ Driver tahu spot kuliner lokal, perjalanan bisnis jadi menyenangkan. Koneksi Wi-Fi mobil kencang.",
    avatar:
      "https://images.unsplash.com/photo-1507591064344-4c6ce005b128?q=80&w=100&auto=format&fit=crop",
  },
  {
    name: "Putri Ayu",
    handle: "@putri.ayu",
    review:
      "★★★★★ Ekstensi sewa mendadak diproses mulus. Admin fleksibel dan informatif. Terbaik!",
    avatar:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=100&auto=format&fit=crop",
  },
  {
    name: "Rizky Fadillah",
    handle: "@rizkyfdl",
    review:
      "★★★★★ Inspeksi unit sebelum & sesudah jelas, foto kondisi dikirim ke email. Transparan & profesional.",
    avatar:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=100&auto=format&fit=crop",
  },
];

const SectionTestimonial = () => {
  return (
    <Section
      id="testimonial"
      animation="zoom-out"
      viewportAmount={0.4}
    >
      <KineticTestimonial
        testimonials={testimonials}
        className="bg-white md:py-0 py-0 not-prose"
        cardClassName="hover:scale-105 shadow-lg"
        avatarClassName="ring-2 ring-primary"
        desktopColumns={3}
        tabletColumns={3}
        mobileColumns={2}
        speed={1.4}
        title="Ulasan Penyewaan Mobil"
        subtitle="Penilaian asli dari pelanggan kami � booking cepat, armada bersih, driver profesional, dan harga transparan." />
    </Section>
  );
};

export default SectionTestimonial;

