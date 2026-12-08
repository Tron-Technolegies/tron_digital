import React from "react";

const principles = [
  {
    number: "01",
    title: "Unity",
    highlight: "We grow together.",
    description:
      "We believe strong results come from collaboration — within our team, with our partners, and with our clients. By sharing ideas, knowledge, and responsibility, we build better solutions and stronger relationships.",
    icon: "unity",
  },
  {
    number: "02",
    title: "Quality Assurance",
    highlight: "Details matter to us.",
    description:
      "We set high standards for our work and don’t cut corners. Every strategy, design, and campaign is reviewed, refined, and optimized to ensure it performs the way it’s meant to.",
    icon: "quality",
  },
  {
    number: "03",
    title: "The Customer First",
    highlight: "People before projects.",
    description:
      "Before we build, we listen. Understanding our clients’ goals, challenges, and expectations helps us create solutions that truly work and relationships that last.",
    icon: "customer",
  },
  {
    number: "04",
    title: "Go Green",
    highlight: "Progress with responsibility.",
    description:
      "We believe growth shouldn’t come at the cost of the planet. From mindful processes to sustainable digital practices, we aim to do our part in building a better future.",
    icon: "green",
  },
];

function PrincipleIcon({ type }) {
  return (
    <svg
      viewBox="0 0 100 100"
      className="h-[75px] w-[75px] text-purple-300"
      fill="none"
      stroke="currentColor"
      strokeWidth="0.9"
    >
      {type === "unity" && (
        <>
          <ellipse cx="50" cy="50" rx="42" ry="17" />
          <ellipse cx="50" cy="50" rx="42" ry="17" transform="rotate(60 50 50)" />
          <ellipse cx="50" cy="50" rx="42" ry="17" transform="rotate(120 50 50)" />
          <circle cx="50" cy="50" r="3" />
        </>
      )}

      {type === "quality" && (
        <>
          <rect x="19" y="19" width="62" height="62" transform="rotate(45 50 50)" />
          <rect x="29" y="29" width="42" height="42" transform="rotate(45 50 50)" />
          <rect x="39" y="39" width="22" height="22" transform="rotate(45 50 50)" />
          <path d="M43 51l5 5 10-12" />
        </>
      )}

      {type === "customer" && (
        <>
          <circle cx="50" cy="50" r="42" />
          <circle cx="50" cy="50" r="33" />
          <path d="M50 25 C54 39 61 46 75 50 C61 54 54 61 50 75 C46 61 39 54 25 50 C39 46 46 39 50 25Z" />
        </>
      )}

      {type === "green" && (
        <>
          <path d="M18 82 C35 55 52 25 83 15 C80 48 60 77 18 82Z" />
          <path d="M18 82 C42 58 57 42 80 20" />
          <path d="M36 65l-3-19 M49 52l-1-18 M60 41l12 2" />
        </>
      )}
    </svg>
  );
}

function Principles() {
  return (
    <section id="principles" className="w-full border-t border-white/15 py-16 text-white md:py-20">
      {/* Heading */}
      <div className="mb-16 grid grid-cols-1 gap-8 md:grid-cols-[1.5fr_0.8fr] md:items-center">
        <div>
          <span className="mb-5 block text-[10px] tracking-wide text-purple-300">
            OUR PRINCIPLES
          </span>

          <h2 className="text-[clamp(45px,6vw,68px)] font-normal leading-[1.05] tracking-tight">
            We Make –
            <br />
            <span className="text-purple-300">Intelligence Visible</span>
          </h2>
        </div>

        <p className="max-w-[370px] text-[14px] leading-[1.7] text-white/70 md:ml-auto">
          Our principles guide how we think, build, and deliver. They keep us focused on what
          matters — doing meaningful work, creating real value, and delivering excellence in every
          project we take on.
        </p>
      </div>

      {/* Principle rows */}
      <div>
        {principles.map((item) => (
          <article
            key={item.number}
            className="grid grid-cols-[55px_1fr] gap-x-5 gap-y-5 border-t border-white/20 py-5 md:grid-cols-[75px_1.1fr_120px_1.7fr] md:items-start md:gap-x-5 md:py-5"
          >
            <span className="text-[25px] font-normal text-purple-300">{item.number}</span>

            <h3 className="text-[25px] font-semibold leading-tight">{item.title}</h3>

            <div className="hidden items-center justify-center md:flex">
              <PrincipleIcon type={item.icon} />
            </div>

            <div className="col-span-2 md:col-span-1">
              <div className="mb-2 text-[16px] font-semibold text-purple-300">{item.highlight}</div>

              <p className="max-w-[520px] text-[13px] leading-[1.7] text-white/70">
                {item.description}
              </p>
            </div>

            {/* Mobile icon */}
            <div className="col-span-2 flex justify-center md:hidden">
              <PrincipleIcon type={item.icon} />
            </div>
          </article>
        ))}
        <div className="border-t border-white/20" />
      </div>
    </section>
  );
}

export default Principles;
