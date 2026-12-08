export default function VoltCTA() {
  return (
    <section className="bg-[#050505] px-6 py-24 text-center text-white sm:px-10 lg:px-[6%]">
      <div className="mx-auto max-w-[850px]">
        <h2 className="text-4xl font-semibold leading-[1.15] tracking-tight sm:text-5xl lg:text-6xl">
          Ready to Amplify Your Digital Presence?
        </h2>

        <p className="mx-auto mt-5 max-w-[600px] text-sm leading-[1.7] text-white/60 sm:text-base">
          Join the ranks of successful brands that have transformed their digital marketing with
          Tron Volt. Our expert team is ready to craft a strategy tailored to your unique goals.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <a
            href="mailto:rizwan@trondigital.ae"
            className="rounded-full bg-purple-300 px-7 py-3.5 text-xs font-semibold text-black no-underline transition hover:bg-purple-200"
          >
            Get free strategy session
          </a>

          <a
            href="#case-studies"
            className="rounded-full border border-white/20 px-7 py-3.5 text-xs font-semibold text-white no-underline transition hover:border-purple-300 hover:text-purple-300"
          >
            View Case studies
          </a>
        </div>
      </div>
    </section>
  );
}
