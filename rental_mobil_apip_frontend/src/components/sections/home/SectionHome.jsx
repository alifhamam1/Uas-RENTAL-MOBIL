// ============================================================================
// File: src/sections/SectionHome.jsx
// ============================================================================
import Section from "@/components/ui/section";
import React, { useState } from "react";
import Image from "@/components/ui/Image";
import { motion } from "framer-motion";
import { scaleIn } from "@/lib/motion";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, A11y } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const SectionHome = () => {
  // Tema: Rental Mobil
  const slides = [
    {
      src: new URL("@/assets/images/cars/banner-1.png", import.meta.url).href,
      title: "Sewa Mobil Harian",
    },
    {
      src: new URL("@/assets/images/cars/banner-2.png", import.meta.url).href,
      title: "Armada Terbaru & Bersih",
    },
    {
      src: new URL("@/assets/images/cars/banner-3.png", import.meta.url).href,
      title: "Promo Weekend Hemat",
    },
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <Section
      id="home"
      animation="slide-right"
      viewportAmount={0.45}
      animationDelay={0.05}
      className="mt-10"
    >
      {/* Fokus desktop saja */}
      <div className="relative hidden w-full md:block">
        {/* Container tinggi khusus desktop agar image tidak overflow */}
        <div className="hero-container relative rounded-lg overflow-hidden md:h-[64vh] lg:h-[70vh]">
          <motion.div
            variants={scaleIn(0.05, 0.98)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="h-full"
          >
            <Swiper
              className="hero-swiper h-full"
              modules={[Navigation, Pagination, A11y]}
              spaceBetween={16}
              slidesPerView={1}
              navigation
              pagination={{
                clickable: true,
                bulletClass: "rb-bullet",
                bulletActiveClass: "rb-bullet-active",
                renderBullet: (index, className) =>
                  `<span class="${className}" aria-label="Slide ${
                    index + 1
                  }"></span>`,
              }}
              onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
              onAfterInit={(swiper) => setActiveIndex(swiper.realIndex)}
            >
              {slides.map((s, i) => (
                <SwiperSlide key={i} className="relative h-full bg-white">
                  <Image
                    src={s.src}
                    alt={s.title}
                    priority={i === 0}
                    className="w-full h-full object-cover select-none"
                  />
                </SwiperSlide>
              ))}
            </Swiper>
          </motion.div>
        </div>
      </div>
    </Section>
  );
};

export default SectionHome;
