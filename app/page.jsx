import React from "react";
import Hero from "./Components/Hero";
import About from "./Components/About";
import Services from "./Components/Services";
import Portfolio from "./Components/Portfolio";
import WhyChooseUs from "./Components/WhyChooseUs";
import CTA from "./Components/CTA";

export default function FrameHouseCreative() {
  return (
    <main className="flex flex-col w-full max-w-7xl mx-auto px-4 sm:px-8 md:px-12 lg:px-20 py-10 gap-20 sm:gap-28 md:gap-32 lg:gap-40">
      <Hero />
      <About />
      <Services />
      <Portfolio />
      <WhyChooseUs />
      <CTA />
    </main>
  );
}