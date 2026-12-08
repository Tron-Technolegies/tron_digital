const stats = [
  { number: "150+", label: "Campaigns Launched" },
  { number: "300%", label: "Average ROI Increase" },
  { number: "50+", label: "Brands Transformed" },
  { number: "24/7", label: "Support Available" },
];

export default function DigitalMarketing() {
  return (
    <section className="bg-[#050505] px-6 py-12 text-white sm:px-10 lg:px-[6%]">
      <div className="mx-auto max-w-[1400px] border-t border-white/15 pt-10">
        <div className="text-center">
          <h2 className="text-4xl font-normal tracking-tight sm:text-5xl lg:text-6xl">
            Digital Marketing Excellence
          </h2>

          <p className="mx-auto mt-4 max-w-[650px] text-sm leading-[1.7] text-white/60 sm:text-base">
            Transform your digital presence with strategies built for performance and scale. At TRON
            Digital, we don’t just run campaigns — we engineer digital success through data,
            creativity, and continuous optimization.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-5 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="border-t border-white/15 pt-5 text-center">
              <p className="text-4xl font-bold text-purple-300 sm:text-5xl">{stat.number}</p>

              <p className="mt-4 text-xs text-white/60 sm:text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
