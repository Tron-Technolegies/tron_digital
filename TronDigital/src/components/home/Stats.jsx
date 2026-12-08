import React from "react";

function Stats() {
  return (
    <section className="grid grid-cols-1 gap-8 border-t border-white/15 py-12 md:grid-cols-2 lg:grid-cols-[1.05fr_1.1fr_1.1fr]">
      <div className="flex gap-7">
        <h2 className="text-5xl font-normal">3+</h2>

        <div>
          <h3 className="mb-3 mt-1 text-base">Years of Experience</h3>

          <p className="max-w-[270px] text-xs leading-6 text-gray-400">
            Helping brands grow through data-driven SEO, high-performing ad campaigns, and
            conversion-focused digital strategies across multiple industries.
          </p>
        </div>
      </div>

      <div className="border-y border-white/15 py-7 md:border-y-0 md:border-x md:px-8 lg:py-0">
        <p className="mb-7 text-xs text-gray-400">Achievement</p>

        <div className="flex justify-between gap-5">
          <div>
            <h2 className="text-3xl font-normal">100+</h2>
            <span className="text-xs text-gray-400">Project</span>
          </div>

          <div>
            <h2 className="text-3xl font-normal">40+</h2>
            <span className="text-xs text-gray-400">Brand</span>
          </div>

          <div>
            <h2 className="text-3xl font-normal">85+</h2>
            <span className="text-xs text-gray-400">Award</span>
          </div>
        </div>
      </div>

      <div>
        <h2 className="mb-4 text-2xl font-normal leading-tight">
          Business Team
          <br />
          Works
        </h2>

        <p className="max-w-[300px] text-xs leading-6 text-gray-400">
          A collaborative team of strategists, marketers, designers, and analysts working together
          to turn business goals into scalable digital success.
        </p>
      </div>
    </section>
  );
}

export default Stats;
