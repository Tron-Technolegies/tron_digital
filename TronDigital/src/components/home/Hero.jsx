import React from "react";
import knot from "../../assets/knot.png";

function Hero() {
  return (
    <section
      id="home"
      className="grid min-h-[560px] grid-cols-1 items-center gap-8 py-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12"
    >
      <div className="max-w-[650px]">
        <div className="mb-7 flex items-center gap-3 text-[10px] tracking-wider text-gray-400">
          <span className="h-2 w-2 rounded-full bg-purple-400"></span>
          WELCOME TO TRON DIGITAL
        </div>

        <h1 className="text-[clamp(42px,5.5vw,68px)] font-normal leading-[1.1] tracking-tight">
          Bringing a
          <br />
          Revolution in
          <br />
          <span className="font-bold text-purple-400">Digital Marketing</span>
        </h1>

        <p className="mt-8 max-w-[470px] text-sm leading-7 text-gray-400">
          TRON Digital is a creative growth acceleration company obsessed with delivering
          measurable, real-world business results — not vanity metrics.
        </p>

        <a
          href="#contact"
          className="mt-8 inline-flex items-center gap-6 rounded-full bg-purple-300 px-6 py-3 text-sm text-black no-underline transition hover:-translate-y-1 hover:bg-purple-200"
        >
          Let's Get Started
          <span className="text-xl">↗</span>
        </a>
      </div>

      <div className="flex w-full flex-col items-center justify-center">
        <img
          src={knot}
          alt="Purple 3D knot"
          className="h-[350px] w-full max-w-[470px] object-contain md:h-[400px]"
        />

        <span className="mt-3 self-end pr-8 text-[9px] tracking-widest text-gray-500">
          SCROLL TO EXPLORE
        </span>
      </div>
    </section>
  );
}

export default Hero;
