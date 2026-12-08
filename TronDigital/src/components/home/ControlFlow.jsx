import React from "react";
import flowIllustration from "../../assets/flow-illustration.png";

function ControlFlow() {
  return (
    <section
      id="control-flow"
      className="w-full overflow-hidden border-b border-white/15 py-20 text-center text-white md:py-24"
    >
      {/* Main content */}
      <div className="mx-auto max-w-[750px] px-5">
        <h2 className="text-[clamp(48px,7vw,84px)] font-bold leading-[1.05] tracking-tight">
          Control the flow.
          <br />
          <span className="text-purple-300">Work Faster.</span>
        </h2>

        <p className="mx-auto mt-10 max-w-[600px] text-[15px] leading-[1.7] text-white/75">
          Move from scattered efforts to streamlined execution. We help you simplify workflows,
          automate smarter, and turn data into clear actions — so your team can focus on what
          actually drives growth.
        </p>

        <p className="mx-auto mt-3 max-w-[600px] text-[15px] leading-[1.7] text-white/75">
          Whether it’s marketing, technology, or performance optimization, we build systems that
          keep your business moving forward.
        </p>

        <a
          href="#contact"
          className="mt-8 inline-flex items-center gap-4 rounded-full bg-purple-300 px-9 py-3.5 text-[13px] font-semibold text-black no-underline transition duration-300 hover:-translate-y-1 hover:bg-purple-200"
        >
          Start for free
          <span className="text-xl font-normal text-black">↗</span>
        </a>
      </div>

      {/* Graph */}
      <div className="mt-16 w-full overflow-hidden">
        <img
          src={flowIllustration}
          alt="Control flow illustration"
          className="h-auto w-full object-contain"
        />
      </div>
    </section>
  );
}

export default ControlFlow;
