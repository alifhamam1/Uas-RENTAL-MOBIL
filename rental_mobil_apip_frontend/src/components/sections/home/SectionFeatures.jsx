import Section from "@/components/ui/section";
import React from "react";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer, itemUp } from "@/lib/motion";
import {
  Car,
  CalendarClock,
  ShieldCheck,
  CreditCard,
  Headphones,
  MapPin,
} from "lucide-react";
import SpotlightCard from "@/components/cards/spotlight-card";

const SectionFeatures = () => {
  const features = [
    {
      icon: <CalendarClock className="h-6 w-6" />,
      title: "Booking Cepat",
      desc: "Pesan mobil dalam hitungan menit dengan integrasi kalender dan konfirmasi instan.",
    },
    {
      icon: <Car className="h-6 w-6" />,
      title: "Pilihan Mobil Lengkap",
      desc: "Dari city car hingga SUV dan premium—pilih sesuai kebutuhan Anda.",
    },
    {
      icon: <CreditCard className="h-6 w-6" />,
      title: "Pembayaran Nyaman",
      desc: "Dukungan e‑wallet, kartu, dan transfer. Invoice otomatis & transparan.",
    },
    {
      icon: <ShieldCheck className="h-6 w-6" />,
      title: "Aman & Terlindungi",
      desc: "Opsi asuransi, pengecekan rutin, dan riwayat kendaraan yang jelas.",
    },
    {
      icon: <Headphones className="h-6 w-6" />,
      title: "Bantuan 24/7",
      desc: "Tim support siap membantu kapan saja lewat chat & telepon.",
    },
    {
      icon: <MapPin className="h-6 w-6" />,
      title: "Antar‑Jemput Fleksibel",
      desc: "Ambil/antar kendaraan di lokasi Anda dengan pelacakan real‑time.",
    },
  ];

  return (
    <Section
      id="features"
      animation="zoom-in"
      animationDelay={0.1}
      viewportAmount={0.35}
    >
      <section className="relative py-10 md:py-14">
        <div className="mx-auto max-w-screen-xl px-2 md:px-4 lg:px-8">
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
                Fitur Unggulan Rental Mobil
              </motion.h3>
              <motion.p
                variants={fadeInUp(0.05)}
                className="text-gray-600 mb-8 md:mb-12 text-center w-full max-w-2xl px-4 text-sm mt-3 text-center"
              >
                Semua yang Anda butuhkan untuk pengalaman sewa mobil yang cepat,
                aman, dan nyaman.
              </motion.p>
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={staggerContainer(0.06, 0.1)}
            className="relative mt-10 md:mt-12"
          >
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {features.map((item, idx) => (
                <motion.li key={idx} variants={itemUp(idx)} className="list-none">
                  <SpotlightCard
                    className="rounded-xl bg-transparent border-primary/10 gap-4 flex flex-col"
                    spotlightColor="rgb(164, 143, 255, 0.4)"
                  >
                    <div className="text-primary inline-flex h-12 w-12 items-center justify-center rounded-full border bg-primary/10 ring-1 ring-primary/20">
                      {item.icon}
                    </div>
                    <h4 className="font-display text-lg font-semibold tracking-tight">
                      {item.title}
                    </h4>
                    <p className="text-foreground/70">{item.desc}</p>
                  </SpotlightCard>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>
    </Section>
  );
};

export default SectionFeatures;
