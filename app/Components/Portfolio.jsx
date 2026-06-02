"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { FaArrowUpRightFromSquare, FaChevronLeft, FaChevronRight } from "react-icons/fa6";

const Portfolio = () => {
  const categories = [
    "Graphic Design",
    "Web Development",
    "Video Editing",
    "Marketing",
  ];

  const projects = [
    {
      title: "Luxury Brand Identity",
      category: "Graphic Design",
      description: "Modern branding and social media visuals designed for premium businesses.",
      image: "https://images.unsplash.com/photo-1545239351-1141bd82e8a6?q=80&w=1600&auto=format&fit=crop",
      link: "https://www.behance.net", 
    },
    {
      title: "Company Profile",
      category: "Graphic Design",
      description: "Clean promotional Company Profile for Industry.",
      image: "https://i.ibb.co.com/QjHxZ0Ss/Company-Profile-BDKD.png",
      link: "https://heyzine.com/flip-book/40203dbb80.html", 
    },
    {
      title: "Mirzapur Times",
      category: "Web Development",
      description: "Responsive Newsportal website focused on performance and conversion.",
      image: "https://i.ibb.co.com/23RC3kSC/Mirzapur-Times-p1.png",
      link: "https://www.mirzapurtimes.com", 
    },
    {
      title: "Creative Portfolio Website",
      category: "Web Development",
      description: "Modern UI/UX experience crafted for creators and agencies.",
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1600&auto=format&fit=crop",
      link: "#",
    },
    {
      title: "Cinematic Promo Edit",
      category: "Video Editing",
      description: "Professional promotional editing for modern brands and campaigns.",
      image: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=1600&auto=format&fit=crop",
      link: "https://www.youtube.com", 
    },
    {
      title: "Social Media Reel Edit",
      category: "Video Editing",
      description: "Fast-paced engaging short-form content optimized for reach.",
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1600&auto=format&fit=crop",
      link: "https://www.youtube.com",
    },
    {
      title: "Digital Ad Campaign",
      category: "Marketing",
      description: "Social media campaign designed for growth and engagement.",
      image: "https://images.unsplash.com/photo-1557838923-2985c318be48?q=80&w=1600&auto=format&fit=crop",
      link: "#",
    },
    {
      title: "Business Growth Strategy",
      category: "Marketing",
      description: "Content and marketing visuals built to improve brand visibility.",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1600&auto=format&fit=crop",
      link: "#",
    },
  ];

  const [activeCategory, setActiveCategory] = useState(categories[0]);
  const marqueeContainerRef = useRef(null);
  const projectRefs = useRef({});

  // Sort projects sequentially by category to ensure seamless layout clustering
  const sortedProjects = [...projects].sort((a, b) => {
    return categories.indexOf(a.category) - categories.indexOf(b.category);
  });

  // Smooth scroll tracking alignment system
  useEffect(() => {
    const targetElement = projectRefs.current[activeCategory];
    const container = marqueeContainerRef.current;

    if (targetElement && container) {
      const containerLeft = container.getBoundingClientRect().left;
      const targetLeft = targetElement.getBoundingClientRect().left;
      const targetScrollPos = container.scrollLeft + (targetLeft - containerLeft) - 24; // Padded centering layout step

      container.scrollTo({
        left: targetScrollPos,
        behavior: "smooth",
      });
    }
  }, [activeCategory]);

  const scrollStep = (direction) => {
    if (marqueeContainerRef.current) {
      const containerWidth = marqueeContainerRef.current.offsetWidth;
      const distance = containerWidth * 0.45; // Mathematical fraction step sizing for modular grids
      marqueeContainerRef.current.scrollBy({
        left: direction === "left" ? -distance : distance,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      id="portfolio"
      className="w-full scroll-mt-24 md:scroll-mt-28 lg:scroll-mt-32 py-20 md:py-28 bg-zinc-950/20 overflow-hidden relative"
    >
      {/* Top Section Border Accents */}
      <div className="absolute top-0 left-6 right-6 h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent pointer-events-none" />

      {/* Main Structural Aligned Header Grid */}
      <div className="max-w-7xl mx-auto px-6 w-full">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end border-b border-white/10 pb-12">
          
          {/* Header Typography Elements */}
          <div className="md:col-span-7 lg:col-span-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/5 bg-white/[0.02] mb-4 select-none">
              <span className="w-1 h-1 rounded-full bg-white/40" />
              <span className="text-white/40 uppercase tracking-[0.25em] text-[10px] font-semibold">
                Index System
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-none">
              Selected Production.
            </h2>
          </div>
          
          {/* Descriptive Copy Block & Fine Control Pipelines */}
          <div className="md:col-span-5 lg:col-span-4 flex flex-col sm:flex-row md:flex-col lg:flex-row items-start sm:items-end md:items-start lg:items-end justify-between gap-6 w-full">
            <p className="text-white/40 text-sm font-light leading-relaxed max-w-sm">
              An index of curated technical interfaces, tailored commercial identities, and high-retention media deployments.
            </p>
            
            {/* Functional Minimalist Nav Arrows */}
            <div className="flex gap-2 shrink-0 self-end md:self-start lg:self-end">
              <button
                type="button"
                onClick={() => scrollStep("left")}
                className="p-3.5 rounded-xl border border-white/10 bg-white/5 text-white/60 hover:bg-white/10 hover:text-white active:scale-95 transition-all duration-300"
                aria-label="Scroll left"
              >
                <FaChevronLeft size={12} />
              </button>
              <button
                type="button"
                onClick={() => scrollStep("right")}
                className="p-3.5 rounded-xl border border-white/10 bg-white/5 text-white/60 hover:bg-white/10 hover:text-white active:scale-95 transition-all duration-300"
                aria-label="Scroll right"
              >
                <FaChevronRight size={12} />
              </button>
            </div>
          </div>
        </div>

        {/* Dynamic Categories Hub Bar */}
        <div className="flex flex-wrap gap-2 mt-10 p-1.5 rounded-2xl border border-white/5 bg-white/[0.02] w-fit backdrop-blur-xl">
          {categories.map((category, index) => {
            const isSelected = activeCategory === category;
            return (
              <button
                key={`cat-${index}`}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`px-5 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all duration-300 active:scale-98 relative ${
                  isSelected
                    ? "bg-white text-black shadow-xl shadow-white/5"
                    : "text-white/50 hover:text-white/90 hover:bg-white/[0.03]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Horizon-Spillover Production Showcase Canvas Grid */}
      <div className="w-full pl-6 max-w-7xl mx-auto mt-14">
        <div
          ref={marqueeContainerRef}
          className="flex gap-6 overflow-x-auto pb-12 pr-6 scrollbar-hide snap-x snap-mandatory scroll-smooth overflow-y-hidden"
          style={{
            scrollbarWidth: "none",
            msOverflowStyle: "none",
          }}
        >
          {sortedProjects.map((project, index) => {
            const isFirstOfGroup = index === sortedProjects.findIndex(p => p.category === project.category);
            const isHighlighted = activeCategory === project.category;

            return (
              <Link
                key={`proj-${index}-${project.title.replace(/\s+/g, "-").toLowerCase()}`}
                href={project.link}
                target={project.link.startsWith("http") ? "_blank" : undefined}
                rel={project.link.startsWith("http") ? "noopener noreferrer" : undefined}
                ref={isFirstOfGroup ? (el) => (projectRefs.current[project.category] = el) : null}
                className={`group block min-w-[85vw] md:min-w-[420px] md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] snap-start rounded-[2rem] overflow-hidden border transition-all duration-500 ease-out shrink-0 bg-gradient-to-b ${
                  isHighlighted 
                    ? "border-white/20 from-white/[0.05] to-transparent shadow-2xl shadow-black/80" 
                    : "border-white/5 from-white/[0.01] to-transparent hover:border-white/10 opacity-60 hover:opacity-100"
                }`}
              >
                {/* Media Component Frame & Vignette Layer */}
                <div className="aspect-[16/10] overflow-hidden relative bg-zinc-950 border-b border-white/5">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-103 opacity-90 group-hover:opacity-100 filter brightness-[0.95]"
                    loading="lazy"
                  />
                  {/* Subtle Top-Down & Bottom-Up Studio Shaders */}
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-black/30 opacity-80 group-hover:opacity-40 transition-opacity duration-500 pointer-events-none" />
                </div>

                {/* Text Metric/Metadata Segment */}
                <div className="p-7 relative">
                  <div className="flex items-center justify-between gap-4 mb-3">
                    <span className="text-[9px] uppercase tracking-[0.25em] font-bold text-white/30 group-hover:text-white/60 transition-colors duration-300">
                      {project.category}
                    </span>
                    {project.link !== "#" && (
                      <div className="p-2 rounded-lg bg-white/0 border border-transparent group-hover:bg-white/5 group-hover:border-white/10 transition-all duration-300">
                        <FaArrowUpRightFromSquare 
                          size={10} 
                          className="text-white/30 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300" 
                        />
                      </div>
                    )}
                  </div>
                  
                  <h3 className="text-xl font-bold tracking-tight text-white/90 group-hover:text-white transition-colors duration-300">
                    {project.title}
                  </h3>
                  
                  <p className="mt-3 text-white/40 group-hover:text-white/50 text-xs font-light leading-relaxed line-clamp-2 min-h-[36px] transition-colors duration-300">
                    {project.description}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;