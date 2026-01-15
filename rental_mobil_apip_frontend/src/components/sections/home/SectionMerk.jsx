// ============================================================================
// File: src/sections/SectionMerk.jsx
// ============================================================================
import Section from "@/components/ui/section";
import { SparklesCore } from "@/components/ui/sparkles";
import React from "react";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer, itemUp, scaleIn } from "@/lib/motion";

const brands = [
  {
    name: "BMW",
    src: new URL("@/assets/images/brands/bmw.svg", import.meta.url).href,
  },
  {
    name: "TESLA",
    src: new URL("@/assets/images/brands/tesla.svg", import.meta.url).href,
  },
  {
    name: "FERARI",
    src: new URL("@/assets/images/brands/ferari.svg", import.meta.url).href,
  },
  {
    name: "NISSAN",
    src: new URL("@/assets/images/brands/nissan.svg", import.meta.url).href,
  },
  {
    name: "MARCEDES",
    src: new URL("@/assets/images/brands/marcedes.svg", import.meta.url).href,
  },
];

const SectionMerk = () => {
  return (
    <Section
      id="merk"
      className="bg-white h-98"
      animation="slide-down"
      viewportAmount={0.4}
    >
      {/* kenapa text-primary di kontainer? agar pseudo elements (currentColor) ikut warna brand */}
      <div className="w-full overflow-hidden bg-white text-primary">
        <div className="mx-auto w-full max-w-6xl px-6">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.35 }}
            variants={staggerContainer(0.08, 0.1)}
            className="text-center flex flex-col justify-center items-center"
          >
            <motion.h2
              variants={fadeInUp(0)}
              className="font-display text-3xl md:text-4xl lg:text-5xl"
            >
              Rental Mobil Tepercaya
            </motion.h2>
            <motion.p
              variants={fadeInUp(0.05)}
              className="text-gray-600 mb-8 md:mb-12 text-center w-full max-w-2xl px-4 text-sm mt-3 "
            >
              Dipercaya oleh berbagai merek kendaraan populer
            </motion.p>
          </motion.div>

          {/* Logo merek-merek mobil */}

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.25 }}
            variants={staggerContainer(0.06, 0.1)}
            className="grid grid-cols-2 gap-6 md:grid-cols-5 md:gap-8 mt-8"
          >
            {brands.map((b, idx) => (
              <motion.div
                key={b.name}
                variants={itemUp(idx)}
                className="flex items-center justify-center"
                aria-label={b.name}
                title={b.name}
              >
                {/* Hanya height yang di-set; width auto agar proporsi SVG benar */}
                <motion.img
                  variants={scaleIn(0.05)}
                  src={b.src}
                  alt={b.name}
                  className="h-12 w-auto object-contain opacity-80 transition hover:opacity-100 md:h-16 lg:h-20 xl:h-24"
                  loading="lazy"
                />
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Sparkles di area bawah dengan gradasi mengikuti text-primary (currentColor) */}
        <div className="relative mt-0 h-48 w-screen [mask-image:radial-gradient(60%_70%,white,transparent)] before:absolute before:inset-0 before:bg-[radial-gradient(circle_at_bottom_center,currentColor,transparent_70%)] before:opacity-25 after:absolute after:top-1/2 after:-left-1/2 after:aspect-[1/0.7] after:w-[200%] after:rounded-[100%] after:border-t after:border-neutral-200 after:bg-white bottom-24">
          <SparklesCore
            id="tsparticles"
            background="transparent"
            particleDensity={260}
            className="absolute inset-x-0 bottom-0 h-full w-full [mask-image:radial-gradient(55%_70%,white,transparent_85%)]"
          />
        </div>
      </div>
    </Section>
  );
};

export default SectionMerk;
