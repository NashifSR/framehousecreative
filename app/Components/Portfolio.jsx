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
      title: "Premium Bike Service",
      category: "Web Development",
      description: "Modern UI/UX experience crafted for small shops.",
      image: "https://res.cloudinary.com/dcwouacgz/image/upload/v1787022148/Premium_Bike_elp8nt.png",
      link: "https://prebiserv.netlify.app/",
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
  const [mounted, setMounted] = useState(false);
  const marqueeContainerRef = useRef(null);
  const projectRefs = useRef({});

  const sortedProjects = [...projects].sort((a, b) => {
    return categories.indexOf(a.category) - categories.indexOf(b.category);
  });

  // Sync component mount to guarantee hydration completes safely before running animations
  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    const targetElement = projectRefs.current[activeCategory];
    const container = marqueeContainerRef.current;

    if (targetElement && container) {
      const containerLeft = container.getBoundingClientRect().left;
      const targetLeft = targetElement.getBoundingClientRect().left;
      const targetScrollPos = container.scrollLeft + (targetLeft - containerLeft) - 16;

      container.scrollTo({
        left: targetScrollPos,
        behavior: "smooth",
      });
    }
  }, [activeCategory, mounted]);

  const scrollStep = (direction) => {
    if (marqueeContainerRef.current) {
      const containerWidth = marqueeContainerRef.current.offsetWidth;
      const distance = containerWidth * 0.75; 
      marqueeContainerRef.current.scrollBy({
        left: direction === "left" ? -distance : distance,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      id="portfolio"
      className="w-full scroll-mt-20 md:scroll-mt-28 lg:scroll-mt-32 py-16 md:py-28 bg-zinc-950/20 overflow-hidden relative"
    >
      <div className="absolute top-0 left-6 right-6 h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent pointer-events-none" />

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full">
        
        {/* Header Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-end border-b border-white/10 pb-8 md:pb-12">
          <div className="md:col-span-7 lg:col-span-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/5 bg-white/[0.02] mb-3 md:mb-4 select-none">
              <span className="w-1 h-1 rounded-full bg-white/40" />
              <span className="text-white/40 uppercase tracking-[0.25em] text-[10px] font-semibold">
                Index System
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight md:leading-none">
              Selected Production.
            </h2>
          </div>
          
          <div className="md:col-span-5 lg:col-span-4 flex flex-col sm:flex-row md:flex-col lg:flex-row items-start sm:items-end md:items-start lg:items-end justify-between gap-6 w-full">
            <p className="text-white/40 text-xs sm:text-sm font-light leading-relaxed max-w-sm">
              An index of curated technical interfaces, tailored commercial identities, and high-retention media deployments.
            </p>
            
            {/* Functional Control Arrows */}
            <div className="flex gap-2 shrink-0 self-end sm:self-auto md:self-start lg:self-end">
              <button
                type="button"
                onClick={() => scrollStep("left")}
                className="p-3 rounded-xl border border-white/10 bg-white/5 text-white/60 hover:bg-white/10 hover:text-white active:scale-95 transition-all duration-300"
                aria-label="Scroll left"
              >
                <FaChevronLeft size={12} />
              </button>
              <button
                type="button"
                onClick={() => scrollStep("right")}
                className="p-3 rounded-xl border border-white/10 bg-white/5 text-white/60 hover:bg-white/10 hover:text-white active:scale-95 transition-all duration-300"
                aria-label="Scroll right"
              >
                <FaChevronRight size={12} />
              </button>
            </div>
          </div>
        </div>

        {/* Categories Bar */}
        <div className="flex overflow-x-auto gap-1.5 mt-8 md:mt-10 p-1.5 rounded-xl md:rounded-2xl border border-white/5 bg-white/[0.02] w-full sm:w-fit backdrop-blur-xl scrollbar-hide">
          {categories.map((category, index) => {
            const isSelected = activeCategory === category;
            return (
              <button
                key={`cat-${index}`}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`px-4 md:px-5 py-2 md:py-2.5 rounded-lg md:rounded-xl text-[11px] md:text-xs font-semibold tracking-wide transition-all duration-300 whitespace-nowrap active:scale-98 ${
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

        {/* Carousel Viewport Container */}
        <div className="w-full mt-10 md:mt-14 relative">
          <div
            ref={marqueeContainerRef}
            className="flex gap-4 md:gap-6 overflow-x-auto pb-6 pr-4 scrollbar-hide snap-x snap-mandatory scroll-smooth overflow-y-hidden"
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
                  // FIXED: Safe runtime callback conditional to block SSR element injection tracking
                  ref={(el) => {
                    if (mounted && isFirstOfGroup && el) {
                      projectRefs.current[project.category] = el;
                    }
                  }}
                  className={`group block w-[85vw] sm:w-[48vw] md:w-[340px] lg:w-[380px] snap-start rounded-[1.5rem] md:rounded-[2rem] overflow-hidden border transition-all duration-500 ease-out shrink-0 bg-gradient-to-b ${
                    isHighlighted 
                      ? "border-white/20 from-white/[0.05] to-transparent shadow-2xl shadow-black/80 shadow-zinc-950/50" 
                      : "border-white/5 from-white/[0.01] to-transparent hover:border-white/10 opacity-60 sm:opacity-50 hover:opacity-100"
                  }`}
                >
                  {/* Media Frame */}
                  <div className="aspect-[16/10] overflow-hidden relative bg-zinc-950 border-b border-white/5">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-103 opacity-90 group-hover:opacity-100 filter brightness-[0.95]"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-black/30 opacity-80 group-hover:opacity-40 transition-opacity duration-500 pointer-events-none" />
                  </div>

                  {/* Metadata Segment */}
                  <div className="p-5 md:p-7 relative">
                    <div className="flex items-center justify-between gap-4 mb-2 md:mb-3">
                      <span className="text-[9px] uppercase tracking-[0.25em] font-bold text-white/30 group-hover:text-white/60 transition-colors duration-300">
                        {project.category}
                      </span>
                      {project.link !== "#" && (
                        <div className="p-1.5 rounded-lg bg-white/0 border border-transparent group-hover:bg-white/5 group-hover:border-white/10 transition-all duration-300">
                          <FaArrowUpRightFromSquare 
                            size={10} 
                            className="text-white/30 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300" 
                          />
                        </div>
                      )}
                    </div>
                    
                    <h3 className="text-lg md:text-xl font-bold tracking-tight text-white/90 group-hover:text-white transition-colors duration-300">
                      {project.title}
                    </h3>
                    
                    <p className="mt-2 md:mt-3 text-white/40 group-hover:text-white/50 text-[11px] md:text-xs font-light leading-relaxed line-clamp-2 min-h-[32px] md:min-h-[36px] transition-colors duration-300">
                      {project.description}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Portfolio;