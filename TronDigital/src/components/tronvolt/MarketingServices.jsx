const services = [
  {
    title: "Performance Marketing",
    description:
      "Data-driven campaigns that deliver measurable ROI through advanced analytics and optimization strategies.",
    items: ["PPC Management", "Conversion Optimization", "Analytics & Reporting", "A/B Testing"],
  },
  {
    title: "Social Media Strategy",
    description:
      "Build authentic connections with your audience across all major social platforms.",
    items: [
      "Content Creation",
      "Community Management",
      "Influencer Partnerships",
      "Social Commerce",
    ],
  },
  {
    title: "SEO & Content Marketing",
    description:
      "Dominate search results with strategic content that drives organic traffic and engagement.",
    items: ["Technical SEO", "Content Strategy", "Link Building", "Local SEO"],
  },
  {
    title: "Marketing Automation",
    description:
      "Streamline your marketing processes with intelligent automation and personalization.",
    items: ["Email Campaigns", "Lead Nurturing", "Customer Journeys", "CRM Integration"],
  },
];

export default function MarketingServices() {
  return (
    <section className="bg-[#050505] px-6 py-12 text-white sm:px-10 lg:px-[6%]">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-5 md:grid-cols-2">
        {services.map((service) => (
          <article
            key={service.title}
            className="rounded-2xl border border-white/10 bg-[#121014] p-6 sm:p-7"
          >
            <div className="mb-4 h-px w-6 bg-purple-300" />

            <h3 className="text-xl font-semibold sm:text-2xl">{service.title}</h3>

            <p className="mt-3 text-sm leading-[1.6] text-white/60">{service.description}</p>

            <ul className="mt-4">
              {service.items.map((item) => (
                <li key={item} className="border-t border-white/10 py-3 text-xs text-purple-200/80">
                  {item}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
