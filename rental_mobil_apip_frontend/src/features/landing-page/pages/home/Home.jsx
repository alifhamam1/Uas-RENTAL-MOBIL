import SectionCars from "@/components/sections/home/SectionCars";
import SectionFeatures from "@/components/sections/home/SectionFeatures";
import SectionHome from "@/components/sections/home/SectionHome";
import SectionMerk from "@/components/sections/home/SectionMerk";
import SectionTestimonial from "@/components/sections/home/SectionTestimonial";
import Navbar from "@/components/ui/navbar";
import React from "react";

export const Home = () => {
  return (
    <div className="flex flex-col w-screen min-h-screen items-start justify-start overflow-x-hidden relative space-y-2 md:space-y-4 lg:space-y-8">
      <Navbar />
      <SectionHome />
      <SectionMerk />
      <SectionFeatures />
      <SectionCars />
      <SectionTestimonial />
    </div>
  );
};
