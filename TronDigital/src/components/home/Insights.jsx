import abuDhabi from "../../assets/img3.jpg";
import seoAds from "../../assets/img2.jpg";
import localSeo from "../../assets/img1.jpg";

const articles = [
  {
    category: "Search Strategy",
    title: "SEO vs Google Ads: Which Is Better for Your Business in the UAE?",
    description:
      "Compare organic search and paid ads to find the right approach for your UAE business.",
    image: seoAds,
  },
  {
    category: "Local SEO",
    title: "Local SEO in Abu Dhabi: How to Rank Your Business on Google Maps",
    description: "Discover how local SEO can help customers find your business on Google Maps.",
    image: localSeo,
  },
];

export default function Insights() {
  return (
    <section className="w-full bg-[#050505] px-6 py-24 text-white sm:px-10 lg:px-[6%]">
      <div className="mx-auto max-w-[1400px]">
        {/* Heading */}
        <div className="mb-12 flex flex-col justify-between gap-8 md:flex-row">
          <div>
            <p className="mb-4 text-[10px] uppercase tracking-wide text-purple-300">Insights</p>

            <h2 className="text-4xl font-normal leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
              Our Latest
              <br />
              Digital Insights
            </h2>
          </div>

          <p className="max-w-[300px] self-end text-[13px] leading-[1.5] text-white/55">
            Practical ideas, real-world learnings, and expert perspectives on digital marketing,
            technology, and growth. No jargon. No guesswork. Just insights you can apply.
          </p>
        </div>

        {/* Featured Article */}
        <div className="grid grid-cols-1 gap-6 border-b border-white/10 pb-10 lg:grid-cols-12">
          <div className="overflow-hidden lg:col-span-8">
            <img
              src={abuDhabi}
              alt="Abu Dhabi skyline at sunset"
              className="h-[260px] w-full object-cover sm:h-[360px] lg:h-[390px]"
            />
          </div>

          <div className="flex flex-col justify-between border-t border-white/10 py-5 lg:col-span-4 lg:border-t-0 lg:py-5">
            <div>
              <p className="mb-6 text-[9px] uppercase tracking-wide text-purple-300">
                Digital Marketing
              </p>

              <h3 className="max-w-[350px] text-2xl font-semibold leading-[1.2] sm:text-3xl">
                How Digital Marketing Helps Businesses Grow Faster in Abu Dhabi’s Competitive Market
              </h3>

              <p className="mt-6 max-w-[340px] text-[12px] leading-relaxed text-white/50">
                Explore how digital marketing helps businesses grow in Abu Dhabi’s competitive
                market.
              </p>
            </div>

            <a
              href="#"
              className="mt-8 text-[11px] text-purple-300 no-underline transition hover:text-white"
            >
              Read article →
            </a>
          </div>
        </div>

        {/* Other Articles */}
        <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-2">
          {articles.map((article) => (
            <article key={article.title} className="group">
              <div className="overflow-hidden">
                <img
                  src={article.image}
                  alt={article.title}
                  className="h-[230px] w-full object-cover transition duration-500 group-hover:scale-[1.03] sm:h-[280px]"
                />
              </div>

              <div className="pt-5">
                <p className="mb-2 text-[9px] uppercase tracking-wide text-purple-300">
                  {article.category}
                </p>

                <h3 className="max-w-[550px] text-xl font-semibold leading-[1.2] sm:text-2xl">
                  {article.title}
                </h3>

                <p className="mt-5 max-w-[550px] text-[12px] leading-relaxed text-white/50">
                  {article.description}
                </p>

                <a
                  href="#"
                  className="mt-6 inline-block text-[11px] text-purple-300 no-underline transition hover:text-white"
                >
                  Read article →
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
