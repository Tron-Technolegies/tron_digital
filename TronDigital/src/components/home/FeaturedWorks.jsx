import React from "react";

import work1 from "../../assets/work1.png";
import work2 from "../../assets/work2.png";
import work3 from "../../assets/work3.png";
import work4 from "../../assets/work4.png";

function FeaturedWorks() {
  const projects = [
    { image: work1, name: "LOGOFOLIO" },
    { image: work2, name: "ISHADIGITAL" },
    { image: work3, name: "ORB" },
    { image: work4, name: "JUST" },
  ];

  return (
    <section id="works" className="overflow-hidden pb-16">
      <div className="border-t border-white/15 pb-7 pt-12">
        <h2 className="text-sm font-semibold tracking-wide">FEATURED WORKS</h2>
      </div>

      <div className="relative w-screen -ml-[calc((100vw-100%)/2)] overflow-hidden">
        <div className="flex w-max animate-[scrollWorks_45s_linear_infinite] gap-8 hover:[animation-play-state:paused]">
          {[...projects, ...projects].map((project, index) => (
            <div
              key={index}
              className="relative h-[420px] w-[320px] shrink-0 overflow-hidden bg-[#151515] md:h-[475px] md:w-[380px]"
            >
              <img
                src={project.image}
                alt={project.name}
                className="h-full w-full object-cover transition duration-500 hover:scale-105"
              />

              <span className="absolute bottom-6 left-6 text-xs text-white drop-shadow-lg">
                {project.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 flex justify-between gap-4 border-t border-white/20 pt-4 text-[10px] text-gray-300">
        <span>LOGOFOLIO</span>
        <span>SELECTED IDENTITY WORK / SAMPLE VISUALS</span>
      </div>

      <div className="mt-9 flex justify-end">
        <a
          href="#contact"
          className="text-xs text-white no-underline transition hover:text-purple-400"
        >
          SEE MORE PROJECTS ↗
        </a>
      </div>
    </section>
  );
}

export default FeaturedWorks;
