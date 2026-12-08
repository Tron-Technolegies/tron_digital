import React from "react";
import ribbon from "../../assets/ribbon.png";

const beliefItems = [
  {
    title: "Designing Experiences That Create Impact",
    description:
      "We design digital experiences that go beyond aesthetics. By combining strategy, technology, and user behavior insights, we create meaningful interactions that build trust, drive engagement, and leave a lasting impact on audiences.",
  },
  {
    title: "Built to Influence. Optimized to Convert.",
    description:
      "Our focus is on experiences that convert. From websites and campaigns to content and performance funnels, we ensure every touchpoint is optimized to influence decisions and deliver measurable business outcomes.",
  },
  {
    title: "Built for What's Next",
    description:
      "We think beyond the present. By embracing innovation, emerging technologies, and evolving digital trends, we help brands stay relevant, adapt to change, and prepare for what's next.",
  },
  {
    title: "Driven by Purpose and Performance",
    description:
      "Every decision has a purpose. We combine creativity, data, and strategy to build digital solutions that create meaningful value and support sustainable business growth.",
  },
];

function Beliefs() {
  return (
    <section
      id="beliefs"
      className="relative w-full overflow-hidden py-20 text-white md:py-24 mt-10"
    >
      {/* Purple ribbon background */}
      <div className="pointer-events-none absolute left-0 top-0 z-0 h-[390px]   ">
        <img
          src={ribbon}
          alt=""
          aria-hidden="true"
          className="h-full w-full object-fill opacity-90"
        />
      </div>

      {/* Main heading and description */}
      <div className="relative z-10">
        <h2 className="max-w-[650px] text-[clamp(52px,8vw,100px)] font-normal leading-[0.98] tracking-tight">
          <span className="text-purple-300">We believe</span>
          <br />
          in defining
          <br />
          the future
        </h2>

        <p className="mt-10 max-w-[650px] text-[14px] leading-[1.8] text-white/70">
          At TRON, we don’t react to change — we help shape it. Our belief system is built around
          innovation, performance, and purpose-driven digital growth. Every strategy, experience,
          and solution we create is designed to move brands forward in a fast-evolving digital
          world.
        </p>
      </div>

      {/* Belief content grid */}
      <div className="relative z-10 mt-16 grid grid-cols-1 gap-x-16 md:grid-cols-2">
        {beliefItems.map((item) => (
          <article key={item.title} className="border-t border-white/20 py-5">
            <div className="mb-3 h-px w-7 bg-purple-300/70" />

            <h3 className="max-w-[450px] text-[25px] font-semibold leading-[1.2]">{item.title}</h3>

            <p className="mt-3 max-w-[500px] text-[13px] leading-[1.8] text-white/70">
              {item.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Beliefs;
