"use client";

import React, { useState, useEffect } from "react";
import Hero from "./Components/Hero";
import About from "./Components/About";
import Services from "./Components/Services";
import Portfolio from "./Components/Portfolio";
import WhyChooseUs from "./Components/WhyChooseUs";
import CTA from "./Components/CTA";

export default function FrameHouseCreative() {
  const [hasMounted, setHasMounted] = useState(false);

  // Force synchronization: Ensures the component only renders layout architecture
  // once the client handles hydration parameters safely.
  useEffect(() => {
    setHasMounted(true);
  }, []);

  if (!hasMounted) {
    // Render a minimal structural shell to match server-side HTML initial markers
    return <main className="w-full min-h-screen bg-zinc-950" />;
  }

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