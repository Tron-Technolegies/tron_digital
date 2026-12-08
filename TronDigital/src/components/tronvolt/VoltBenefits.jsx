const benefits = [
  {
    title: "Fuel Your Growth",
    description:
      "Empower your journey with guided learning, real-world projects, and hands-on experiences designed to sharpen skills and build confidence in the digital space.",
  },
  {
    title: "98% Client Success Rate",
    description:
      "Built on trust, execution, and continuous improvement. Our ecosystem supports individuals and teams in achieving consistent, measurable progress.",
  },
  {
    title: "Lead the Way",
    description:
      "Stay ahead with access to insights, tools, and collaborative challenges that help you innovate, adapt, and grow in a rapidly evolving digital world.",
  },
];

export default function VoltBenefits() {
  return (
    <section className="bg-[#050505] px-6 py-8 text-white sm:px-10 lg:px-[6%]">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-5 md:grid-cols-3">
        {benefits.map((item) => (
          <div
            key={item.title}
            className="rounded-2xl border border-white/10 bg-[#121014] p-6 sm:p-7"
          >
            <div className="mb-4 h-px w-6 bg-purple-300" />

            <h3 className="text-xl font-semibold sm:text-2xl">{item.title}</h3>

            <p className="mt-3 text-sm leading-[1.6] text-white/60">{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
