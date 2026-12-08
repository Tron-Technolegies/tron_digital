export default function Brainstorm() {
  return (
    <section
      id="contact"
      className="relative flex min-h-[430px] w-full items-center justify-center overflow-hidden bg-[#050505] px-6 py-24 text-center text-white"
    >
      {/* Left decorative circles */}
      <div className="pointer-events-none absolute -left-[270px] top-[-80px] h-[430px] w-[430px] rounded-full border border-purple-400/25">
        <div className="absolute inset-[15px] rounded-full border border-purple-400/25" />
        <div className="absolute inset-[30px] rounded-full border border-purple-400/25" />
        <div className="absolute inset-[45px] rounded-full border border-purple-400/25" />
        <div className="absolute inset-[60px] rounded-full border border-purple-400/25" />
      </div>

      {/* Right decorative circles */}
      <div className="pointer-events-none absolute -right-[270px] top-[-80px] h-[430px] w-[430px] rounded-full border border-purple-400/25">
        <div className="absolute inset-[15px] rounded-full border border-purple-400/25" />
        <div className="absolute inset-[30px] rounded-full border border-purple-400/25" />
        <div className="absolute inset-[45px] rounded-full border border-purple-400/25" />
        <div className="absolute inset-[60px] rounded-full border border-purple-400/25" />
      </div>

      {/* Content */}
      <div className="relative z-10">
        <p className="mb-5 text-[11px] font-semibold uppercase tracking-wide text-purple-300">
          Start Building Ideas
        </p>

        <h2 className="text-5xl font-semibold tracking-tight sm:text-6xl md:text-7xl lg:text-[84px]">
          Brainstorm now!
        </h2>

        <p className="mx-auto mt-6 max-w-[570px] text-sm leading-[1.7] text-white/70 sm:text-base">
          Turn ideas into action with the right strategy, tools, and support. Whether you’re
          planning a campaign, building a product, or scaling your brand, TRON Digital helps you
          move from thinking to doing — faster and smarter.
        </p>

        <a
          href="mailto:rizwan@trondigital.ae"
          className="mt-9 inline-flex items-center gap-4 rounded-full bg-purple-300 px-9 py-3.5 text-[12px] font-semibold text-black no-underline transition hover:-translate-y-1 hover:bg-purple-200"
        >
          Start For Free
          <svg
            viewBox="0 0 24 24"
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M7 17 17 7M7 7h10v10" />
          </svg>
        </a>
      </div>
    </section>
  );
}
