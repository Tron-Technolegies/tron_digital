import sphere from "../../assets/sphere.png";

export default function VoltHero() {
  return (
    <section className="w-full bg-[#050505] px-6 pb-16 pt-16 text-white sm:px-10 lg:px-[6%]">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="mb-3 text-xs text-purple-300">Be the Future</p>

            <h1 className="text-7xl font-medium leading-[0.95] tracking-tight sm:text-8xl lg:text-[112px]">
              Tron
              <span className="block font-bold text-purple-300">VOLT</span>
            </h1>

            <p className="mt-10 max-w-[440px] text-xl leading-[1.5] text-white/90 sm:text-2xl">
              A hub for digital creators, learners, and innovators to connect, grow, and thrive.
            </p>
          </div>

          <div className="flex justify-center lg:justify-end">
            <img
              src={sphere}
              alt="Tron Volt digital sphere"
              className="w-full max-w-[500px] object-contain"
            />
          </div>
        </div>

        <p className="mt-10 max-w-[760px] text-base leading-[1.7] text-white/65 sm:text-lg">
          Tron VOLT is where ideas turn into action. Whether you’re learning digital skills,
          building creative projects, or experimenting with new technologies, VOLT gives you the
          space, tools, and community to move forward with confidence.
        </p>
      </div>
    </section>
  );
}
