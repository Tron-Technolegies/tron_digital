import React from "react";

function About() {
  return (
    <section id="about" className="w-full border-y border-white/15 py-12 sm:py-14 lg:py-5">
      {/* Section label */}
      <p className="mb-5 text-[10px] font-medium tracking-wide text-purple-300">
        ABOUT TRON DIGITAL
      </p>

      {/* Main heading */}
      <h2 className="max-w-[850px] text-[clamp(32px,4vw,48px)] font-normal leading-[1.12] tracking-tight text-white">
        Building Brands That Stand Out in a
        <br className="hidden sm:block" /> World Full of Noise.
      </h2>

      {/* Description */}
      <div className="mt-7 flex justify-end">
        <p className="max-w-[540px] text-[15px] font-normal leading-[1.6] text-white/65">
          At TRON Digital, we don’t believe in generic marketing. We build brands that are visible,
          memorable, and performance-driven. Every strategy we design is rooted in data, creativity,
          and a clear understanding of business goals. From building strong digital foundations to
          scaling through SEO, performance marketing, and content-led growth, we help brands cut
          through the noise and create real impact in competitive markets. We don’t chase trends —
          we build systems that deliver consistent, measurable growth.
        </p>
      </div>
    </section>
  );
}

export default About;
