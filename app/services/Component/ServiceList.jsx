import React from "react";
import ServicesCard from "./ServicesCard";

const ServiceList = () => {
  const services = [
    // Video Editing
    {
      category: "Video Editing",
      title: "Promotional Videos",
      description: "High-quality YouTube and social media videos that capture attention and increase engagement.",
    },
    {
      category: "Video Editing",
      title: "Event Highlights",
      description: "Dynamic recaps of corporate events, weddings, or social gatherings with smooth transitions.",
    },
    {
      category: "Video Editing",
      title: "Social Media Reels",
      description: "Short-form videos optimized for Instagram, TikTok, and YouTube Shorts to boost reach.",
    },
    {
      category: "Video Editing",
      title: "Product Demos",
      description: "Engaging demo videos showcasing products or services in a professional manner.",
    },
    {
      category: "Video Editing",
      title: "Motion Graphics",
      description: "Animated graphics and visual effects to enhance storytelling and brand identity.",
    },

    // Graphic Design
    {
      category: "Graphic Design",
      title: "Logo Design",
      description: "Modern and minimalistic logos that reflect brand identity and values.",
    },
    {
      category: "Graphic Design",
      title: "Marketing Materials",
      description: "Eye-catching posters, flyers, brochures, and banners for print or digital use.",
    },
    {
      category: "Graphic Design",
      title: "Social Media Graphics",
      description: "Custom-designed visuals for social media posts, ads, and stories to boost engagement.",
    },
    {
      category: "Graphic Design",
      title: "Brand Identity",
      description: "Complete branding solutions including color schemes, typography, and design guidelines.",
    },
    {
      category: "Graphic Design",
      title: "Infographics",
      description: "Visually compelling infographics that simplify complex information for your audience.",
    },

    // Social Media Marketing
    {
      category: "Social Media Marketing",
      title: "Meta Ads Campaigns",
      description: "Targeted Facebook & Instagram ad campaigns designed to increase conversions and ROI.",
    },
    {
      category: "Social Media Marketing",
      title: "Social Media Content Creation",
      description: "Engaging posts, stories, and videos tailored for your social media audience.",
    },
    {
      category: "Social Media Marketing",
      title: "Audience Targeting & Analytics",
      description: "Precise targeting, A/B testing, and performance tracking to optimize campaigns.",
    },
    {
      category: "Social Media Marketing",
      title: "Email Marketing Funnels",
      description: "Automated funnels to nurture leads and improve retention and engagement.",
    },
    {
      category: "Social Media Marketing",
      title: "SEO & Website Support",
      description: "Enhancing online presence with SEO optimization and website management services.",
    },
  ];

  // Group services by category
  const categories = [...new Set(services.map((s) => s.category))];

  const categoryDescriptions = {
    "Video Editing": "We create professional video content for brands, events, and social media to engage your audience effectively.",
    "Graphic Design": "Our design services help your brand stand out with logos, posters, banners, and other visual content.",
    "Social Media Marketing": "We manage social campaigns, paid ads, and audience engagement strategies to grow your online presence.",
  };

  return (
    <section className="bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-4">
        {categories.map((category) => (
          <div key={category} className="mb-14">
            <h2 className="text-3xl font-extrabold mb-3">{category}</h2>
            <p className="text-gray-600 mb-6">{categoryDescriptions[category]}</p>
            <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services
                .filter((service) => service.category === category)
                .map((service, index) => (
                  <ServicesCard
                    key={index}
                    title={service.title}
                    description={service.description}
                    small // pass a prop to make the card smaller
                  />
                ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ServiceList;
