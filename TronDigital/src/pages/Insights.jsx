import img3 from "../assets/img3.jpg";
import img2 from "../assets/img2.jpg";
import img1 from "../assets/img1.jpg";

const blogs = [
  {
    number: "01",
    image: img3,
    title: "How Digital Marketing Helps Businesses Grow Faster in Abu Dhabi’s Competitive Market",
    link: "/insights/blog-1",
  },
  {
    number: "02",
    image: img2,
    title: "SEO vs Google Ads: Which Is Better for Your Business in the UAE?",
    link: "/insights/blog-2",
  },
  {
    number: "03",
    image: img1,
    title: "Local SEO in Abu Dhabi: How to Rank Your Business on Google Maps",
    link: "/insights/blog-3",
  },
];

export default function Insights() {
  return (
    <div className="min-h-screen w-full overflow-hidden bg-[#050505] text-white">
      <main className="px-5 sm:px-10 lg:px-[6%]">
        <div className="mx-auto max-w-[1400px]">
          {/* Hero Section */}
          <section className="pb-16 pt-14 sm:pb-20 sm:pt-16 lg:pb-20 lg:pt-16">
            <p className="mb-5 text-[10px] tracking-wide text-white/55">INSIGHTS</p>

            <h1 className="text-[64px] font-normal leading-[0.95] tracking-tight sm:text-[90px] md:text-[105px] lg:text-[112px]">
              All Blogs
            </h1>

            <p className="mt-10 max-w-[540px] text-sm leading-[1.65] text-white/65 sm:text-base">
              Practical ideas, real-world learnings, and expert perspectives on digital marketing,
              technology, and growth. No jargon. No guesswork. Just insights you can apply.
            </p>
          </section>

          {/* Blog Articles */}
          <section className="border-t border-white/15">
            {blogs.map((blog) => (
              <article
                key={blog.number}
                className="grid grid-cols-1 gap-7 border-b border-white/15 py-7 sm:gap-9 sm:py-8 lg:grid-cols-[365px_1fr] lg:gap-12 lg:py-5"
              >
                {/* Blog Image */}
                <div className="aspect-[1.55/1] w-full overflow-hidden sm:aspect-[1.65/1] lg:aspect-[1.55/1]">
                  <img
                    src={blog.image}
                    alt={blog.title}
                    className="h-full w-full object-cover transition duration-500 hover:scale-[1.03]"
                  />
                </div>

                {/* Blog Content */}
                <div className="flex min-h-[210px] flex-col items-start justify-between py-1 sm:min-h-[220px] lg:min-h-[230px] lg:py-1">
                  <div>
                    <p className="mb-5 text-[10px] tracking-wide text-white/55">
                      {blog.number} / INSIGHTS
                    </p>

                    <h2 className="max-w-[650px] text-[23px] font-normal leading-[1.2] tracking-tight sm:text-[27px] lg:text-[29px]">
                      {blog.title}
                    </h2>
                  </div>

                  <a
                    href={blog.link}
                    className="mt-8 text-[10px] text-white no-underline transition hover:text-purple-300"
                  >
                    READ ARTICLE
                  </a>
                </div>
              </article>
            ))}
          </section>
        </div>
      </main>
    </div>
  );
}
