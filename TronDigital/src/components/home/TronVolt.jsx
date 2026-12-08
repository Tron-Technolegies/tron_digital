import React from "react";
import sphere from "../../assets/sphere.png";

const voltFeatures = [
  {
    number: "01",
    title: (
      <>
        Empowering the Next Generation of
        <br className="hidden md:block" /> Digital Talent
      </>
    ),
    description:
      "Tron VOLT bridges the gap between learning and real-world execution. From mastering SEO and performance marketing to launching real campaigns and projects, our ecosystem is built to help you turn skills into outcomes. This isn't just learning — it's preparation for the digital economy.",
  },
  {
    number: "02",
    title: "A Community That Grows Together",
    description:
      "Growth is faster when it's shared. Tron VOLT is built on collaboration through live sessions, peer discussions, community challenges, and team-based projects. Learn from mentors, exchange ideas with peers, and build connections that last beyond the platform.",
  },
  {
    number: "03",
    title: "Your Digital Playground",
    description:
      "Tron VOLT is a safe space to experiment, create, and iterate. Test ideas, explore tools, and push creative boundaries while receiving real feedback from industry professionals and an active digital community. Learn by doing — without the fear of failure.",
  },
  {
    number: "04",
    title: "Built for All Stages of Your Journey",
    description:
      "Whether you're starting from zero or scaling an agency or career, Tron VOLT adapts to your level. Get access to curated resources, toolkits, templates, and expert guidance — all designed to support your growth at every stage.",
  },
];

function TronVolt() {
  return (
    <section id="tron-volt" className="w-full border-t border-white/15 pb-16 pt-5 text-white">
      {/* Introduction */}
      <div>
        <p className="mb-3 text-[9px] font-medium tracking-wide text-purple-200">TRON VOLT</p>

        <h2 className="text-[clamp(44px,6vw,64px)] font-normal leading-none tracking-tight">
          Tron VOLT
        </h2>

        <p className="mt-3 max-w-[420px] text-[13px] leading-[1.6] text-white/65">
          A hub for digital creators, learners, and innovators to connect, grow, and thrive.
        </p>
      </div>

      {/* Sphere image */}
      <div className="flex w-full justify-center py-10 md:py-12">
        <img
          src={sphere}
          alt="Tron VOLT glowing digital sphere"
          className="h-[260px] w-[260px] object-contain sm:h-[310px] sm:w-[310px] md:h-[340px] md:w-[340px]"
        />
      </div>

      {/* Feature rows */}
      <div className="border-t border-white/15">
        {voltFeatures.map((feature) => (
          <div
            key={feature.number}
            className="grid grid-cols-1 gap-4 border-b border-white/15 py-7 md:grid-cols-[48px_1.1fr_1fr] md:items-start md:gap-6 lg:gap-7"
          >
            <span className="text-[23px] font-normal leading-none text-purple-300">
              {feature.number}
            </span>

            <h3 className="text-[19px] font-normal leading-[1.35] text-white">{feature.title}</h3>

            <p className="max-w-[400px] text-[12px] leading-[1.45] text-white/65">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default TronVolt;
