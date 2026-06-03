"use client";

import React, { useEffect, useState } from "react";
import { FaArrowRight, FaCircleDot } from "react-icons/fa6";

const Hero = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section
      id="home"
      className="relative max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center pt-24 sm:pt-28 pb-16 md:pb-20 md:pt-36 lg:pt-40 scroll-mt-24 md:scroll-mt-28 lg:scroll-mt-32 overflow-hidden"
    >
      {/* Background Subtle Tech Grid Line */}
      <div className="absolute top-0 left-6 right-6 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent pointer-events-none" />

      {/* LEFT SIDE: Mission Statement & Direct CTA */}
      <div className="flex flex-col items-start lg:col-span-7 z-10 w-full">
        
        {/* Dynamic Studio Availability Badge */}
        <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-white/10 bg-gradient-to-r from-white/[0.05] to-transparent backdrop-blur-xl text-[11px] sm:text-xs font-medium tracking-wide text-white/80 mb-6 select-none shadow-2xl shadow-black/50">
          <FaCircleDot className="text-emerald-400 animate-pulse" size={7} />
          <span>Next-Gen Digital Production Studio</span>
        </div>

        {/* High-Impact Executive Display Typography */}
        <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.1] sm:leading-[1.05] lg:leading-[1.02]">
          We Architecture <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-white/40">
            Digital Authority
          </span>
        </h1>

        {/* Narrative Description Block */}
        <p className="mt-5 sm:mt-6 text-sm sm:text-base md:text-lg text-white/50 font-light leading-relaxed max-w-xl">
          <span className="font-semibold text-white">Frame House Creative</span> is an elite multidisciplinary agency engineering conversion-focused codebases, strategic corporate branding systems, and premium cinematic media assets.
        </p>

        {/* Interactive Functional Control Buttons */}
        <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row gap-3 sm:gap-4 w-full sm:w-auto">
          <button
            type="button"
            className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 sm:py-4 rounded-xl bg-white text-black text-sm font-semibold tracking-wide shadow-xl shadow-white/5 hover:bg-zinc-200 active:scale-98 transition-all duration-300 w-full sm:w-auto"
          >
            Initiate Engagement
            <FaArrowRight size={12} className="group-hover:translate-x-0.5 transition-transform duration-300" />
          </button>

          <button
            type="button"
            className="inline-flex items-center justify-center px-7 py-3.5 sm:py-4 rounded-xl border border-white/10 bg-white/5 text-white/80 text-sm font-medium tracking-wide hover:bg-white/10 hover:border-white/20 active:scale-98 transition-all duration-300 w-full sm:w-auto"
          >
            Review Index
          </button>
        </div>
      </div>

      {/* RIGHT SIDE: Premium Dynamic Media & Metric Matrix */}
      <div className="relative lg:col-span-5 w-full z-10">
        
        {/* Ambient Chromatic Backdrop Vector */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-white/[0.02] blur-[120px] rounded-full pointer-events-none select-none" />

        {/* Main Monolithic Structural Glass Showcase Card */}
        <div className="relative rounded-[1.75rem] sm:rounded-[2.5rem] border border-white/10 bg-gradient-to-b from-white/[0.04] to-transparent backdrop-blur-3xl p-4 sm:p-6 shadow-2xl shadow-black/80 transition-all duration-500 hover:border-white/20 hover:bg-white/[0.06] group overflow-hidden">
          
          {/* Dynamic Image Canvas Frame */}
          <div className="relative aspect-[16/10] rounded-[1.25rem] sm:rounded-[1.75rem] overflow-hidden border border-white/15 bg-zinc-950 isolation-isolate">
            {/* FIXED: Keeps tag structure matching between SSR & Client, using an opacity fade filter to transition */}
            <img
              src="https://images.unsplash.com/photo-1522542550221-31fd19575a2d?q=80&w=1600&auto=format&fit=crop"
              alt="Frame House Production Pipeline"
              className={`w-full h-full object-cover transition-all duration-1000 ease-out group-hover:scale-103 group-hover:opacity-100 ${
                mounted ? "opacity-80" : "opacity-0"
              }`}
              loading="eager"
            />
            
            {/* Skeleton pulse indicator background layer that visually acts as a placeholder underneath */}
            <div className={`absolute inset-0 bg-white/[0.02] transition-opacity duration-500 pointer-events-none ${
              mounted ? "opacity-0" : "opacity-100 animate-pulse"
            }`} />
            
            {/* Cinematic Gradient Vignette Shader */}
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent opacity-90 transition-opacity duration-500 pointer-events-none" />

            {/* Overlaid Active Content Status Glyph */}
            <span className="absolute top-3 left-3 sm:top-4 sm:left-4 inline-flex items-center gap-2 px-3 py-1.5 sm:px-3.5 rounded-full bg-zinc-950/80 backdrop-blur-xl border border-white/10 text-[8px] sm:text-[9px] uppercase font-semibold tracking-widest text-white/90 select-none shadow-xl">
              <span className="w-1.5 h-1.5 rounded-full bg-white/70 animate-ping" />
              SYSTEM OVERVIEW
            </span>
          </div>

          {/* Core Branding Meta Identity */}
          <div className="mt-5 sm:mt-6 px-1">
            <div className="flex items-center justify-between gap-4 flex-wrap">
              <h3 className="text-lg sm:text-xl font-semibold tracking-tight text-white/90 group-hover:text-white transition-colors duration-300">
                Aesthetic Sophistication
              </h3>
              <span className="text-[9px] sm:text-[10px] text-white/30 font-mono tracking-wider select-none">
                [ EST. 2026 ]
              </span>
            </div>
            <p className="text-white/40 text-[11px] sm:text-xs mt-1 font-medium tracking-wide leading-normal">
              Full-Stack Architecture &bull; Creative Direction &bull; Digital Production
            </p>
          </div>

          {/* Geometric Horizon Splitter */}
          <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-white/10 to-transparent my-5 sm:my-6" />

          {/* Quantitative Agency Metric Matrix Framework */}
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            
            {/* Metric Frame A */}
            <div className="relative overflow-hidden rounded-xl sm:rounded-2xl border border-white/5 bg-gradient-to-b from-white/[0.02] to-transparent p-4 sm:p-5 transition-all duration-300 hover:border-white/10 hover:bg-white/[0.04]">
              <div className="flex flex-col">
                <span className="text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-white">100%</span>
                <span className="text-[8px] sm:text-[9px] text-white/30 uppercase tracking-[0.2em] font-semibold mt-1 sm:mt-1.5 leading-none">
                  SLA Performance
                </span>
              </div>
            </div>

            {/* Metric Frame B */}
            <div className="relative overflow-hidden rounded-xl sm:rounded-2xl border border-white/5 bg-gradient-to-b from-white/[0.02] to-transparent p-4 sm:p-5 transition-all duration-300 hover:border-white/10 hover:bg-white/[0.04]">
              <div className="flex flex-col">
                <span className="text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-white">24/7/365</span>
                <span className="text-[8px] sm:text-[9px] text-white/30 uppercase tracking-[0.2em] font-semibold mt-1 sm:mt-1.5 leading-none">
                  Global Integration
                </span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;