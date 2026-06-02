import About from "./Components/About";
import CTA from "./Components/CTA";
import Hero from "./Components/Hero";
import Portfolio from "./Components/Portfolio";
import Services from "./Components/Services";
import WhyChooseUs from "./Components/WhyChooseUs";

export default function FrameHouseCreative() {
  return (
    <main className="flex flex-col items-center justify-center gap-40 px-20 py-10 mx-auto w-full">
      <Hero />
      <About />
      <Services />
      <Portfolio />
      <WhyChooseUs></WhyChooseUs>
      {/* 1. Comment this out. Error gone? The bug is inside WhyChooseUs! */}
      {/* <WhyChooseUs /> */} 
      <CTA />
    </main>
  );
}