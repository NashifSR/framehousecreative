import React from "react";
import theme from "../../../theme"; // adjust path if needed

const ServicesHero = () => {
  return (
    <section
      className="py-24"
      style={{ backgroundColor: theme.colors.primary, color: theme.colors.secondary }}
    >
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h1
          className="text-4xl md:text-5xl font-bold mb-4"
          style={{ color: theme.colors.secondary }}
        >
          Our Services
        </h1>
        <p
          className="text-lg md:text-xl mb-6"
          style={{ color: theme.colors.textSecondary }}
        >
          We craft professional video, design, and social media marketing solutions to elevate your brand and grow your business.
        </p>
        <a
          href="#services"
          className="inline-block px-6 py-3 rounded-lg font-semibold shadow transition"
          style={{
            backgroundColor: theme.colors.accent,
            color: theme.colors.secondary,
          }}
        >
          Explore Services
        </a>
      </div>
    </section>
  );
};

export default ServicesHero;
