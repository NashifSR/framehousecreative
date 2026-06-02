"use client";

import React from "react";
import { 
  FaCompassDrafting, 
  FaSliders, 
  FaComments, 
  FaChartLine, 
  FaArrowUpRightFromSquare 
} from "react-icons/fa6";

const WhyChooseUs = () => {
  const reasons = [
    {
      title: "Premium Creative Direction",
      description: "We engineer hyper-refined visual assets and tailored design languages that anchor brand authority in highly saturated digital sectors.",
      icon: <FaCompassDrafting size={20} />,
    },
    {
      title: "Unified Production Pipelines",
      description: "Code architecture, creative direction, film editing, and user acquisition strategies are synthesized into a single, cohesive workflow.",
      icon: <FaSliders size={20} />,
    },
    {
      title: "Asynchronous Transparency",
      description: "We eliminate bottlenecks with high-bandwidth, direct communications, real-time tracking workspaces, and strict roadmap accountability.",
      icon: <FaComments size={20} />,
    },
    {
      title: "Conversion-Oriented Engineering",
      description: "We do not design for empty aesthetics. Every structural layout, component interaction, and creative choice is built to drive user acquisition.",
      icon: <FaChartLine size={20} />,
    },
  ];

  return (
    <section
      id="why-us"
      className="w-full scroll-mt-24 md:scroll-mt-28 lg:scroll-mt-32 py-16 md:py-24 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 w-full">

        {/* Agency-Level Asymmetric Header */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end border-b border-white/5 pb-10">
          <div className="md:col-span-7 lg:col-span-8">
            <p className="text-white/40 uppercase tracking-[0.3em] text-xs font-semibold mb-3">
              Value Proposition
            </p>
            <h3 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-none">
              Why Partner With Us
            </h3>
          </div>
          
          <div className="md:col-span-5 lg:col-span-4 flex flex-col items-start gap-4 w-full">
            <p className="text-white/50 text-sm md:text-base leading-relaxed">
              Frame House Creative synthesizes analytical methodology and high-end aesthetics to maximize enterprise visual equity.
            </p>
          </div>
        </div>

        {/* 2-Column High-Contrast Value Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
          {reasons.map((reason, index) => (
            <div
              key={`reason-${index}-${reason.title.replace(/\s+/g, "-").toLowerCase()}`}
              className="group relative block rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-transparent p-8 md:p-10 backdrop-blur-2xl hover:bg-white/[0.08] hover:border-white/20 transition-all duration-500 ease-out"
            >
              {/* Corner Accent Graphic */}
              <div className="absolute top-8 right-8 opacity-0 group-hover:opacity-100 translate-x-1 -translate-y-1 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-300 text-white/30 group-hover:text-white/70">
                <FaArrowUpRightFromSquare size={12} />
              </div>

              {/* Functional Row Elements */}
              <div className="flex items-center justify-between mb-8">
                {/* Structural Icon Wrapper */}
                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white/50 group-hover:text-white group-hover:bg-white/10 group-hover:border-white/20 transition-all duration-300">
                  {reason.icon}
                </div>
                
                {/* Minimalist Index Indicator */}
                <span className="text-white/[0.06] group-hover:text-white/10 text-5xl font-bold tracking-tighter transition-colors duration-500 select-none">
                  {`0${index + 1}`}
                </span>
              </div>

              {/* Content Space */}
              <div className="max-w-xl">
                <h4 className="text-xl md:text-2xl font-semibold tracking-tight text-white/90 group-hover:text-white transition-colors duration-300 mb-3">
                  {reason.title}
                </h4>

                <p className="text-white/50 text-sm md:text-base leading-relaxed group-hover:text-white/60 transition-colors duration-300">
                  {reason.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default WhyChooseUs;