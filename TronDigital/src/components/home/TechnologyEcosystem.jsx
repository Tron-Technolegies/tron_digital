import microsoft from "../../assets/logos/microsoft.png";
import adobe from "../../assets/logos/adobe.png";
import shopify from "../../assets/logos/shopify.png";
import slack from "../../assets/logos/slack.png";
import booking from "../../assets/logos/booking.png";

const logos = [
  { name: "Microsoft", image: microsoft },
  { name: "Adobe", image: adobe },
  { name: "Shopify", image: shopify },
  { name: "Slack", image: slack },
  { name: "Booking.com", image: booking },
];

export default function TechnologyEcosystem() {
  return (
    <section className="w-full border-t border-white/15 py-24">
      <div className="mx-auto max-w-[1400px]">
        <p className="mb-5 text-[11px] uppercase tracking-wide text-white/80">
          Technology Ecosystem
        </p>

        <h2 className="max-w-[900px] text-4xl font-normal leading-[1.15] tracking-tight text-white md:text-5xl">
          Collaborations Across the Technology Ecosystem
        </h2>

        <div className="mt-12 grid grid-cols-2 items-center justify-items-center gap-x-8 gap-y-10 sm:grid-cols-3 lg:grid-cols-5">
          {logos.map((logo) => (
            <div key={logo.name} className="flex h-14 w-full items-center justify-center">
              <img
                src={logo.image}
                alt={logo.name}
                className="max-h-10 max-w-[170px] object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
