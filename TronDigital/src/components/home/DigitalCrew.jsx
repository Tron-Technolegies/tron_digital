import React from "react";

import academy from "../../assets/Tron-Academy.png";
import technology from "../../assets/Tron-Technology.png";
import marketing from "../../assets/Tron-Marketing.png";
import studio from "../../assets/Tron-Studio.png";
import tronIcon from "../../assets/tron-icon.png";

const crew = [
  {
    name: "TRON ACADEMY",
    image: academy,
    position: "left-[8%] top-[2%]",
    color: "#c026f5",
    line: "M105 105 C145 155 240 145 300 220",
  },
  {
    name: "TRON TECHNOLOGY",
    image: technology,
    position: "right-[8%] top-[2%]",
    color: "#ffad4d",
    line: "M495 105 C455 155 360 145 300 220",
  },
  {
    name: "TRON MARKETING",
    image: marketing,
    position: "bottom-[2%] left-[8%]",
    color: "#35b9ff",
    line: "M105 335 C145 285 240 295 300 220",
  },
  {
    name: "TRON STUDIO",
    image: studio,
    position: "bottom-[2%] right-[8%]",
    color: "#ff2671",
    line: "M495 335 C455 285 360 295 300 220",
  },
];

function DigitalCrew() {
  return (
    <section
      id="digital-crew"
      className="w-full border-y border-white/15 py-16 text-white md:py-20"
    >
      <div className="grid grid-cols-1 gap-12 md:grid-cols-[0.85fr_1.15fr] md:items-center md:gap-10">
        {/* Left content */}
        <div className="md:border-r md:border-white/10 md:py-10 md:pr-12">
          <h2 className="text-[clamp(48px,6vw,82px)] font-normal leading-[0.98] tracking-tight">
            Our
            <br />
            <span className="text-purple-300">Digital Crew</span>
          </h2>

          <p className="mt-10 max-w-[430px] text-[14px] leading-[1.8] text-white/70">
            At TRON, we’re not just an agency — we’re a connected digital ecosystem. Each vertical
            is built with a clear purpose, working together to create, scale, and sustain digital
            success for brands and professionals. From learning and innovation to execution and
            creativity, our digital crew operates as one unified force.
          </p>
        </div>

        {/* Right ecosystem diagram */}
        <div className="flex items-center justify-center py-5">
          <div className="relative h-[440px] w-full max-w-[560px]">
            {/* Connecting lines */}
            <svg viewBox="0 0 600 440" className="absolute inset-0 h-full w-full" fill="none">
              <path
                d="M105 105 C145 155 240 145 300 220"
                stroke="#a64bc2"
                strokeWidth="1"
                opacity=".7"
              />
              <path
                d="M495 105 C455 155 360 145 300 220"
                stroke="#d18b42"
                strokeWidth="1"
                opacity=".7"
              />
              <path
                d="M105 335 C145 285 240 295 300 220"
                stroke="#35b9ff"
                strokeWidth="1"
                opacity=".7"
              />
              <path
                d="M495 335 C455 285 360 295 300 220"
                stroke="#ff2671"
                strokeWidth="1"
                opacity=".7"
              />

              <circle cx="105" cy="105" r="3" fill="#c026f5" />
              <circle cx="495" cy="105" r="3" fill="#ffad4d" />
              <circle cx="105" cy="335" r="3" fill="#35b9ff" />
              <circle cx="495" cy="335" r="3" fill="#ff2671" />
            </svg>

            {/* Central hub */}
            <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center">
              <div className="absolute h-[180px] w-[180px] rounded-full border border-purple-400/10" />
              <div className="absolute h-[145px] w-[145px] rounded-full border border-purple-400/15" />
              <div className="absolute h-[110px] w-[110px] rounded-full border border-purple-400/25" />

              <div className="flex h-[78px] w-[78px] items-center justify-center rounded-full border border-purple-300/50 bg-purple-500/10 shadow-[0_0_35px_rgba(168,85,247,0.25)]">
                <img src={tronIcon} alt="TRON" className="h-10 w-10 object-contain" />
              </div>
            </div>

            {/* Actual logo images */}
            {crew.map((item) => (
              <div
                key={item.name}
                className={`absolute z-10 flex h-[120px] w-[125px] items-center justify-center ${item.position}`}
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="max-h-[115px] max-w-[125px] object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default DigitalCrew;
