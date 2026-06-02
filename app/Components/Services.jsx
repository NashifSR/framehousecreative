"use client";

import React from "react";
import { 
  FaCameraRetro, 
  FaPalette, 
  FaVideo, 
  FaCode, 
  FaArrowUpRightFromSquare 
} from "react-icons/fa6";

const Services = () => {
  const services = [
    {
      title: "Web Design & Development",
      description: "Engineering high-performance web properties, full-stack SaaS solutions, and immersive digital platforms optimized for speed, security, and enterprise scaling.",
      icon: <FaCode size={22} />,
      sizeClass: "md:col-span-2 lg:col-span-8", // Main focal service
    },
    {
      title: "Graphic Design & Branding",
      description: "Complete corporate identity engineering, digital marketing systems, and high-end brand assets that dominate attention.",
      icon: <FaPalette size={22} />,
      sizeClass: "md:col-span-1 lg:col-span-4",
    },
    {
      title: "Cinematic Video Production",
      description: "High-impact brand commercials, viral short-form editing, reels, and premium motion design built for maximum organic retention.",
      icon: <FaVideo size={22} />,
      sizeClass: "md:col-span-1 lg:col-span-4",
    },
    {
      title: "Premium Post-Processing",
      description: "Commercial-grade image retouching, architectural correction, and advanced color-grading pipelines for international brands.",
      icon: <FaCameraRetro size={22} />,
      sizeClass: "md:col-span-2 lg:col-span-8", // Secondary anchor service
    },
  ];

  return (
    <section
      id="services"
      className="w-full scroll-mt-24 md:scroll-mt-28 lg:scroll-mt-32 py-16 md:py-24 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 w-full">
        
        {/* Agency-Level Asymmetric Header */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end border-b border-white/5 pb-10">
          <div className="md:col-span-7 lg:col-span-8">
            <p className="text-white/40 uppercase tracking-[0.3em] text-xs font-semibold mb-3">
              Capabilities
            </p>
            <h3 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-none">
              Our Expertise
            </h3>
          </div>
          
          <div className="md:col-span-5 lg:col-span-4 flex flex-col items-start gap-4 w-full">
            <p className="text-white/50 text-sm md:text-base leading-relaxed">
              We engineer scalable codebases, precision brand assets, and conversion-optimized interfaces to accelerate enterprise scale.
            </p>
          </div>
        </div>

        {/* Agency Bento Box Grid System */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 mt-12">
          {services.map((service, index) => (
            <div
              key={`service-${index}`}
              className={`group relative block rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-transparent p-8 md:p-10 backdrop-blur-2xl hover:bg-white/[0.08] hover:border-white/20 transition-all duration-500 ease-out ${service.sizeClass}`}
            >
              {/* Dynamic Interactive Hover Icon */}
              <div className="absolute top-8 right-8 opacity-0 group-hover:opacity-100 translate-x-1 -translate-y-1 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-300 text-white/30 group-hover:text-white/70">
                <FaArrowUpRightFromSquare size={13} />
              </div>

              {/* Icon Frame Block */}
              <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white/50 group-hover:text-white group-hover:bg-white/10 group-hover:border-white/20 transition-all duration-300 mb-8">
                {service.icon}
              </div>

              {/* Text Context Frame */}
              <div className="max-w-2xl">
                <h4 className="text-2xl md:text-3xl font-semibold tracking-tight text-white/90 group-hover:text-white transition-colors duration-300 mb-4">
                  {service.title}
                </h4>

                <p className="text-white/50 text-sm md:text-base leading-relaxed group-hover:text-white/70 transition-colors duration-300">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
        
      </div>
    </section>
  );
};

export default Services;