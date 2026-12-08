import React from "react";

const technologies = [
  {
    icon: "atom",
    title: (
      <>
        AI, Insights &<br />
        Performance
        <br />
        Solutions
      </>
    ),
    description:
      "We help businesses leverage AI and data-driven insights to make smarter marketing and growth decisions. From audience analysis and predictive insights to campaign optimization and automation, we integrate AI where it creates real impact — improving efficiency, accuracy, and ROI across your digital efforts. Our focus is not on hype, but on practical AI solutions that enhance performance and scalability.",
  },
  {
    icon: "layers",
    title: (
      <>
        Enterprise Technology
        <br />
        & Growth
        <br />
        Infrastructure
      </>
    ),
    description:
      "A strong digital foundation is critical for sustainable growth. We help businesses build and optimize scalable technology ecosystems — from websites and analytics setups to marketing automation, CRM integrations, and performance tracking systems. Our solutions ensure your digital infrastructure supports faster execution, better decision-making, and long-term business objectives.",
  },
  {
    icon: "design",
    title: (
      <>
        Innovation, Design &<br />
        User Experience
      </>
    ),
    description:
      "In fast-moving digital markets, experience is everything. We design and build digital products, platforms, and brand experiences that are intuitive, conversion-focused, and built for scale. Through human-centered design, rapid prototyping, and UX optimization, we help brands improve engagement, trust, and customer retention while accelerating digital transformation.",
  },
];

function AtomIcon() {
  return (
    <svg
      viewBox="0 0 64 64"
      className="h-14 w-14 text-purple-200"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
    >
      <ellipse cx="32" cy="32" rx="29" ry="12" />
      <ellipse cx="32" cy="32" rx="29" ry="12" transform="rotate(60 32 32)" />
      <ellipse cx="32" cy="32" rx="29" ry="12" transform="rotate(120 32 32)" />
      <circle cx="32" cy="32" r="2.5" fill="currentColor" />
    </svg>
  );
}

function LayersIcon() {
  return (
    <svg
      viewBox="0 0 64 64"
      className="h-14 w-14 text-purple-200"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinejoin="round"
    >
      <path d="M32 5 5 20 32 35 59 20 32 5Z" />
      <path d="M5 31 32 46 59 31" />
      <path d="M5 42 32 57 59 42" />
      <path d="M32 35V57" />
    </svg>
  );
}

function DesignIcon() {
  return (
    <svg
      viewBox="0 0 64 64"
      className="h-14 w-14 text-purple-200"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
    >
      <circle cx="32" cy="32" r="29" />
      <circle cx="32" cy="32" r="23" />
      <path d="M32 9 C36 23 41 28 55 32 C41 36 36 41 32 55 C28 41 23 36 9 32 C23 28 28 23 32 9Z" />
    </svg>
  );
}

function Technology() {
  return (
    <section id="technology" className="w-full border-t border-white/15 py-20">
      {/* Heading */}
      <div className="mb-16">
        <h2 className="text-[clamp(42px,7vw,88px)] font-normal leading-[0.98] tracking-tight text-white">
          Our Technology
          <br />
          <span className="text-purple-300">& Digital Capabilities</span>
        </h2>
      </div>

      {/* Technology rows */}
      <div>
        {technologies.map((item, index) => (
          <div
            key={index}
            className="grid grid-cols-1 gap-7 border-t border-white/15 py-8 md:grid-cols-[72px_1fr_1.15fr] md:items-start md:gap-8 lg:gap-12"
          >
            {/* Icon */}
            <div className="flex items-center md:pt-1">
              {item.icon === "atom" && <AtomIcon />}
              {item.icon === "layers" && <LayersIcon />}
              {item.icon === "design" && <DesignIcon />}
            </div>

            {/* Title */}
            <h3 className="text-[25px] font-normal leading-[1.15] text-white md:text-[27px]">
              {item.title}
            </h3>

            {/* Description */}
            <p className="max-w-[540px] text-[14px] leading-[1.55] text-white/70">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Technology;
