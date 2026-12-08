import React from "react";

const leftExperts = [
  "Platform engineers",
  "Software engineers",
  "Application architects",
  "DevOps experts",
];

const rightExperts = ["Tech strategists", "Designers", "Data scientists", "Innovation experts"];

function ExpertList({ items }) {
  return (
    <div className="w-full">
      {items.map((item) => (
        <div key={item} className="flex min-h-[78px] items-center border-t border-white/15">
          <span className="mr-3 text-[18px] text-purple-300">•</span>
          <span className="text-[17px] text-white/90">{item}</span>
        </div>
      ))}
    </div>
  );
}

function OrbitGraphic() {
  return (
    <div className="relative mx-auto flex aspect-square w-full max-w-[390px] items-center justify-center">
      <div className="absolute inset-[5%] rounded-full border border-purple-300/20" />
      <div className="absolute inset-[17%] rounded-full border border-purple-300/10" />

      <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full" fill="none">
        {/* Orbital paths */}
        <g stroke="#bd8af0" strokeWidth="0.9" opacity="0.48">
          <ellipse cx="200" cy="200" rx="130" ry="48" transform="rotate(20 200 200)" />
          <ellipse cx="200" cy="200" rx="130" ry="48" transform="rotate(35 200 200)" />
          <ellipse cx="200" cy="200" rx="130" ry="48" transform="rotate(50 200 200)" />
          <ellipse cx="200" cy="200" rx="130" ry="48" transform="rotate(65 200 200)" />
          <ellipse cx="200" cy="200" rx="130" ry="48" transform="rotate(80 200 200)" />
          <ellipse cx="200" cy="200" rx="130" ry="48" transform="rotate(95 200 200)" />
          <ellipse cx="200" cy="200" rx="130" ry="48" transform="rotate(110 200 200)" />
          <ellipse cx="200" cy="200" rx="130" ry="48" transform="rotate(125 200 200)" />
        </g>

        {/* Larger orbit */}
        <ellipse
          cx="200"
          cy="200"
          rx="75"
          ry="155"
          transform="rotate(35 200 200)"
          stroke="#c58cf5"
          strokeWidth="1.2"
          opacity="0.65"
        />

        {/* Outer orbit dots */}
        <circle cx="200" cy="35" r="4" fill="#d6b2ff" />
        <circle cx="330" cy="130" r="4" fill="#d6b2ff" />
        <circle cx="330" cy="270" r="4" fill="#d6b2ff" />
        <circle cx="200" cy="365" r="4" fill="#d6b2ff" />
        <circle cx="70" cy="270" r="4" fill="#d6b2ff" />
        <circle cx="70" cy="130" r="4" fill="#d6b2ff" />
      </svg>

      {/* Centre glow */}
      <div className="absolute flex h-[125px] w-[125px] items-center justify-center rounded-full bg-purple-500/10 shadow-[0_0_65px_rgba(168,85,247,0.22)]">
        <span className="text-[66px] leading-none text-purple-200">✦</span>
      </div>
    </div>
  );
}

function DigitalExperts() {
  return (
    <section
      id="digital-experts"
      className="w-full border-t border-white/15 py-16 text-white md:py-20"
    >
      {/* Heading */}
      <div className="grid grid-cols-1 gap-8 border-b border-white/15 pb-12 md:grid-cols-[1.5fr_0.8fr] md:items-center">
        <h2 className="text-[clamp(50px,7vw,80px)] font-normal leading-none tracking-tight">
          Digital Experts
        </h2>

        <p className="max-w-[400px] text-[14px] leading-[1.8] text-white/70 md:ml-auto">
          Our strength lies in people — a multidisciplinary team that blends strategy, creativity,
          and technology. Each role plays a critical part in building digital products, platforms,
          and campaigns that perform in the real world.
        </p>
      </div>

      {/* Experts and central graphic */}
      <div className="mt-16 grid grid-cols-1 items-center gap-10 md:grid-cols-[1fr_1.5fr_1fr] md:gap-12">
        <ExpertList items={leftExperts} />

        <div className="order-first md:order-none">
          <OrbitGraphic />
        </div>

        <ExpertList items={rightExperts} />
      </div>
    </section>
  );
}

export default DigitalExperts;
