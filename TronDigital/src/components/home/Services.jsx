import React from "react";

const services = [
  {
    title: "Digital Marketing",
    description:
      "We drive growth through data-driven SEO, performance marketing, social media, and conversion-focused campaigns. Every strategy is built to increase visibility, generate leads, and deliver ROI — not just impressions.",
    style: "bg-[#281638]",
    size: "lg:col-span-4",
    type: "chart",
  },
  {
    title: "Branding & Design",
    description:
      "Your brand is more than a logo. We create strong brand identities, visual systems, and creative assets that communicate clearly, build trust, and stand out in competitive markets.",
    style: "bg-[#dfc2ff] text-[#171020]",
    size: "lg:col-span-2",
    type: "branding",
  },
  {
    title: "Web Design",
    description:
      "We design and build high-performing websites that are fast, intuitive, and conversion-ready. Every page is crafted to deliver a seamless user experience while supporting business goals.",
    style: "bg-[#151923]",
    size: "lg:col-span-2",
    type: "web",
  },
  {
    title: "App Development",
    description:
      "From concept to launch, we build scalable mobile and web applications tailored to your business needs. Our focus is on performance, usability, and long-term reliability.",
    style: "bg-[#1b1524]",
    size: "lg:col-span-2",
    type: "app",
  },
  {
    title: "Cyber Security",
    description:
      "We help protect your digital assets with advanced cybersecurity solutions. From risk assessments to system protection, we ensure your data, platforms, and operations remain secure.",
    style: "bg-[#151e1a]",
    size: "lg:col-span-2",
    type: "security",
  },
  {
    title: "Blockchain",
    description:
      "We deliver blockchain solutions that support transparency, security, and innovation. From consulting to implementation, we help businesses explore and adopt blockchain with confidence.",
    style: "bg-[#1b1724]",
    size: "lg:col-span-2",
    type: "blockchain",
  },
  {
    title: "Artificial Intelligence",
    description:
      "We implement practical AI solutions that automate processes, improve customer experience, and unlock data-driven insights. Our AI services are designed to enhance efficiency and support smarter decision-making.",
    style: "bg-[#30163a]",
    size: "lg:col-span-4",
    type: "ai",
  },
];

function ServiceIcon({ type }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };

  switch (type) {
    case "chart":
      return (
        <svg viewBox="0 0 200 120" className="h-28 w-48 text-purple-400" {...common}>
          <path d="M5 25H195 M5 55H195 M5 85H195" opacity=".3" />
          <path d="M12 105L55 80L83 91L125 48L157 55L190 18" strokeWidth="3" />
          <circle cx="190" cy="18" r="7" fill="#281638" strokeWidth="2" />
        </svg>
      );

    case "branding":
      return (
        <svg viewBox="0 0 100 80" className="h-20 w-24 text-[#21112d]" {...common}>
          <circle cx="36" cy="36" r="29" fill="#b99bd4" stroke="none" />
          <path
            d="M52 5C57 25 65 34 88 40C65 46 57 55 52 75C47 55 39 46 16 40C39 34 47 25 52 5Z"
            fill="#170c20"
            stroke="none"
          />
          <circle cx="94" cy="13" r="6" />
        </svg>
      );

    case "web":
      return (
        <svg viewBox="0 0 100 70" className="h-16 w-24 text-blue-300" {...common}>
          <rect x="5" y="5" width="88" height="58" rx="6" />
          <path d="M5 17H93 M15 11H16 M22 11H23 M29 11H30" />
          <rect x="15" y="25" width="35" height="27" rx="2" opacity=".6" />
          <path d="M58 28H83 M58 38H83 M58 48H75" />
        </svg>
      );

    case "app":
      return (
        <svg viewBox="0 0 100 70" className="h-16 w-24 text-purple-300" {...common}>
          <rect x="7" y="8" width="54" height="54" rx="8" opacity=".5" />
          <rect x="35" y="3" width="34" height="62" rx="8" fill="#1b1524" />
          <path d="M46 10H58" />
          <circle cx="52" cy="34" r="10" />
          <path d="M47 34L51 38L58 30" />
        </svg>
      );

    case "security":
      return (
        <svg viewBox="0 0 100 75" className="h-16 w-24 text-emerald-200" {...common}>
          <path d="M50 5L75 15V35C75 52 62 64 50 70C38 64 25 52 25 35V15L50 5Z" />
          <path d="M39 36L47 44L63 27" strokeWidth="2" />
          <path d="M17 15H8V55H17 M83 15H92V55H83" opacity=".4" />
        </svg>
      );

    case "blockchain":
      return (
        <svg viewBox="0 0 110 75" className="h-16 w-28 text-purple-200" {...common}>
          <path d="M55 5L98 28L55 52L12 28L55 5Z" />
          <path d="M12 28V51L55 74V52 M98 28V51L55 74" />
          <path d="M55 5V29 M34 17L77 41 M77 17L34 41" opacity=".8" />
          <circle cx="55" cy="29" r="3" fill="currentColor" />
        </svg>
      );

    case "ai":
      return (
        <svg viewBox="0 0 200 120" className="h-28 w-48 text-purple-300" {...common}>
          <ellipse cx="100" cy="60" rx="88" ry="27" transform="rotate(-25 100 60)" />
          <ellipse cx="100" cy="60" rx="88" ry="27" transform="rotate(25 100 60)" />
          <ellipse cx="100" cy="60" rx="42" ry="58" opacity=".7" />
          <path d="M100 40C105 52 111 56 124 60C111 64 105 68 100 80C95 68 89 64 76 60C89 56 95 52 100 40Z" />
          <circle cx="185" cy="32" r="5" />
        </svg>
      );

    default:
      return null;
  }
}

function Services() {
  return (
    <section id="services" className="w-full py-20 text-white">
      {/* Heading and introduction */}
      <div className="mb-8 grid grid-cols-1 items-end gap-6 md:grid-cols-2">
        <div>
          <p className="mb-2 flex items-center gap-1 text-[10px] font-medium text-purple-300">
            <span>✦</span> Our Services
          </p>

          <h2 className="text-[clamp(48px,7vw,72px)] font-normal leading-none tracking-tight">
            What we do
          </h2>
        </div>

        <p className="max-w-[370px] text-[13px] leading-[1.6] text-white/65 md:ml-auto">
          We specialize in building digital solutions that help brands grow, scale, and stay ahead.
          From strategy and creativity to technology and performance, our services are designed to
          deliver real, measurable impact.
        </p>
      </div>

      {/* Service cards */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-6">
        {services.map((service) => {
          const isWide = service.type === "chart" || service.type === "ai";

          return (
            <article
              key={service.title}
              className={`group flex min-h-[218px] flex-col justify-between overflow-hidden rounded-2xl border border-white/10 p-5 transition duration-300 hover:-translate-y-1 hover:border-purple-300/40 ${service.style} ${service.size}`}
            >
              {isWide ? (
                <div className="flex h-full flex-col justify-between gap-5 md:flex-row md:items-center">
                  <div className="max-w-[370px]">
                    <h3 className="mb-3 text-xl font-semibold">{service.title}</h3>
                    <p className="text-[11px] leading-[1.65] text-current opacity-75">
                      {service.description}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center justify-center md:pr-1">
                    <ServiceIcon type={service.type} />
                  </div>
                </div>
              ) : (
                <>
                  <div className="mb-3 flex h-[75px] items-center">
                    <ServiceIcon type={service.type} />
                  </div>

                  <div>
                    <h3 className="mb-2 text-[17px] font-semibold">{service.title}</h3>
                    <p className="text-[11px] leading-[1.65] text-current opacity-75">
                      {service.description}
                    </p>
                  </div>
                </>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default Services;
