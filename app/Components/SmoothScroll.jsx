"use client";

import { useEffect } from "react";
import Lenis from "lenis";

export default function SmoothScroll({ children }) {
  useEffect(() => {
    // 1. Initialize Lenis
    const lenis = new Lenis({
      duration: 1.2,
      lerp: 0.08,
      smoothWheel: true,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // 2. Intercept local anchor link clicks for smooth scrolling
    const handleAnchorClick = (e) => {
      const target = e.target.closest("a");
      
      // Only handle links that point to an ID on the current page (e.g., href="#services")
      if (target && target.hash && target.pathname === window.location.pathname) {
        const targetElement = document.querySelector(target.hash);
        
        if (targetElement) {
          e.preventDefault(); // Stop the instant browser jump
          
          // Let Lenis smoothly animate to the target element
          lenis.scrollTo(targetElement, {
            offset: 0, // Adjust this if you want extra padding from your sticky navbar
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Clean cubic easing
          });
        }
      }
    };

    // Attach click listener to the entire window
    window.addEventListener("click", handleAnchorClick);

    // 3. Clean up events on unmount
    return () => {
      window.removeEventListener("click", handleAnchorClick);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}