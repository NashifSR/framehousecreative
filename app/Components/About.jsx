"use client";

import React from "react";
import { FaCircleDot, FaArrowUpRightFromSquare } from "react-icons/fa6";

export default function About() {
  const stats = [
    {
      value: "15+",
      label: "Enterprise Deployments",
    },
    {
      value: "4",
      label: "Core Digital Vectors",
    },
    {
      value: "24/7",
      label: "Dedicated SLA Support",
    },
  ];

  return (
    <section
      id="about"
      className="w-full scroll-mt-20 sm:scroll-mt-24 md:scroll-mt-28 lg:scroll-mt-36 py-12 sm:py-16 md:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full">
        {/* Adjusted padding on small viewports to maximize readability */}
        <div className="rounded-[1.5rem] sm:rounded-[2.5rem] border border-white/10 bg-gradient-to-b from-white/[0.04] to-transparent backdrop-blur-2xl p-5 sm:p-8 md:p-14 lg:p-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            
            {/* LEFT SIDE: Narrative Block */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <p className="text-white/40 uppercase tracking-[0.3em] text-[10px] sm:text-xs font-semibold mb-3 sm:mb-4 flex items-center gap-2">
                  <FaCircleDot className="text-white/30 animate-pulse" size={8} /> About Studio
                </p>
                <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white leading-[1.15] sm:leading-[1.1]">
                  We architecture modern visual digital ecosystems.
                </h3>
              </div>

              <div className="space-y-4">
                <p className="text-white/60 leading-relaxed text-sm sm:text-base md:text-lg max-w-2xl font-light">
                  Frame House Creative operates as a high-performance, multidisciplinary digital agency. We bridge the gap between aesthetic sophistication and functional engineering across design, media pipelines, and complex web architecture.
                </p>

                <p className="text-white/40 leading-relaxed text-xs sm:text-sm md:text-base max-w-2xl">
                  Our objective is structural transformation: accelerating enterprise visual equity, clarifying product communications, and capturing absolute digital presence with clean, relentless execution.
                </p>
              </div>
            </div>

            {/* RIGHT SIDE: Visual Card & Stats Cluster */}
            <div className="lg:col-span-5 space-y-4 sm:space-y-6 w-full">
              
              {/* Highlight Brand Identity Module */}
              <div className="group relative rounded-2xl sm:rounded-3xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.05] hover:border-white/20 p-5 sm:p-6 md:p-8 transition-all duration-500 ease-out">
                <div className="absolute top-5 right-5 sm:top-6 sm:right-6 text-white/20 group-hover:text-white/60 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300">
                  <FaArrowUpRightFromSquare size={12} />
                </div>

                <div className="flex items-center justify-between mb-4 sm:mb-6">
                  <div>
                    <p className="text-white/30 text-[9px] sm:text-[10px] uppercase tracking-[0.25em] font-medium">
                      Operational Profile
                    </p>
                    <h4 className="text-xl sm:text-2xl font-semibold tracking-tight text-white/90 mt-1">
                      Frame House
                    </h4>
                  </div>
                  {/* Styled Minimal Placeholder for Logo */}
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl border border-white/10 bg-white/5 flex items-center justify-center text-white/20 font-bold tracking-wider text-xs group-hover:text-white group-hover:border-white/20 transition-all duration-300">
                    FH
                  </div>
                </div>

                <p className="text-white/50 text-xs sm:text-sm leading-relaxed group-hover:text-white/60 transition-colors duration-300">
                  Engineering conversion-oriented aesthetics for scaling corporate entities, modern technology startups, and premium digital creators.
                </p>
              </div>

              {/* Grid Metric Framework - Enhanced Responsiveness */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
                {stats.map((stat, index) => (
                  <div
                    key={`stat-${index}`}
                    className="rounded-xl sm:rounded-2xl border border-white/5 bg-gradient-to-b from-white/[0.03] to-transparent p-4 sm:p-5 text-center flex sm:flex-col justify-between sm:justify-center items-center group hover:border-white/10 transition-colors duration-300"
                  >
                    <h5 className="text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-white/90 group-hover:scale-105 transition-transform duration-300 order-2 sm:order-1">
                      {stat.value}
                    </h5>
                    <p className="text-white/30 text-[10px] md:text-xs tracking-wide leading-tight mt-0 sm:mt-2 font-medium text-left sm:text-center max-w-[65%] sm:max-w-none order-1 sm:order-2">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>

            </div>

          </div>
        </div>
      </div>
    </section>
  );
}