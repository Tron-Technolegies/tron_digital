import blogImage from "../assets/img3.jpg";

const articleSections = [
  {
    title: "Digital Marketing in Abu Dhabi: Driving Modern Business Growth",
    paragraphs: [
      "Abu Dhabi is among the most rapidly expanding business centres in the Middle East. The competition has never been more intense, with new businesses, old businesses, and international brands joining the market annually. This environment cannot be satisfied by traditional marketing. Here is the point where digital marketing is strong.",
      "By engaging a trusted digital marketing company in Abu Dhabi, businesses will expand at an accelerated rate to achieve the goals of reaching the right followers, at the right time, with the right message.",
      "Abu Dhabi is considered to be among the rapidly rising business booms in the Middle East. Competition has never been this intense, as new companies, old companies, and international brands are entering the market at an annual rate. In this context, old-fashioned marketing will not suffice. Digital marketing is an effective place to be here.",
      "This is because collaborating with an honest digital marketing agency in Abu Dhabi assists companies in expanding more rapidly by addressing the appropriate audience, at the appropriate moment, and with the appropriate message.",
    ],
  },
  {
    title: "More Accelerated Reach with Target Marketing",
    paragraphs: [
      "Precision is one of the greatest advantages of digital marketing. During the digital marketing services in Abu Dhabi, businesses can target users on the basis of:",
    ],
    bullets: ["Location", "Interests", "Search behavior", "Demographics"],
    after: [
      "This implies that your marketing funds are used up on individuals who have the highest chances of converting instead of a mass audience.",
      "As an illustration, Google Ads will enable your business to be displayed to people who are actively seeking your services. With social media advertisements, you will access customers that fit your description of an ideal customer.",
    ],
  },
  {
    title: "SEO Builds Long-Term Growth",
    paragraphs: [
      "Search Engine Optimization (SEO) serves as an important growth factor to Abu Dhabi businesses. Once your site is ranked higher on Google, you have a steady stream of traffic without having to pay per click.",
      "SEO helps by:",
    ],
    bullets: [
      "Enhancing the presence of the websites",
      "Building brand credibility",
      "Winning high-intent users",
      "Elevating the long-term business growth",
    ],
    after: [
      "A good Abu Dhabi-based professional digital marketing agency will make sure that your site has been optimized with the correct keywords and good content, as well as great technical set-up.",
    ],
  },
  {
    title: "Performance Marketing Provides Rapid Results",
    paragraphs: [
      "Performance marketing is aimed at outcomes, including leads, sales, and conversions. These include Google Ads, paid social campaigns, and retargeting strategies.",
      "The benefit? You only pay for things that can be measured.",
      "Using performance marketing, businesses are able to:",
    ],
    bullets: [
      "Launch campaigns quickly",
      "Test and optimize ads",
      "Scale winning strategies",
      "Generate immediate results",
    ],
    after: [
      "This is particularly useful for startups and expanding businesses in competitive Abu Dhabi markets.",
    ],
  },
  {
    title: "Decisions Made Using Data Enhance ROI",
    paragraphs: [
      "Online marketing offers specific information and insights. You are able to know what works, what does not work, and areas where improvement is required.",
      "This allows businesses to:",
    ],
    bullets: [
      "Optimize campaigns continuously",
      "Reduce wasted spend",
      "Improve conversion rates",
      "Make smarter decisions",
    ],
    after: ["This level of clarity is not possible in traditional marketing."],
  },
  {
    title: "Conclusion",
    paragraphs: [
      "Digital marketing is no longer optional in the competitive market of Abu Dhabi. Companies that invest in SEO, paid ads, and performance-based strategies grow faster, reach more people, and remain ahead of the competition.",
      "Need to expand your business online? Find a reputable digital marketing company in Abu Dhabi and begin to create actual, measurable growth immediately.",
      "For more details, connect with a trusted digital marketing agency in Abu Dhabi and grow your business with result-driven strategies.",
    ],
  },
];

function ArticleSection({ section }) {
  return (
    <section className="mb-10 sm:mb-12">
      <h2 className="mb-4 text-[22px] font-normal leading-[1.25] tracking-tight text-white sm:text-[26px]">
        {section.title}
      </h2>

      {section.paragraphs?.map((paragraph, index) => (
        <p key={index} className="mb-4 text-[14px] leading-[1.65] text-white/65 sm:text-[15px]">
          {paragraph}
        </p>
      ))}

      {section.bullets && (
        <ul className="my-4 space-y-4">
          {section.bullets.map((item, index) => (
            <li key={index} className="text-[14px] leading-[1.65] text-white/65 sm:text-[15px]">
              • {item}
            </li>
          ))}
        </ul>
      )}

      {section.after?.map((paragraph, index) => (
        <p key={index} className="mb-4 text-[14px] leading-[1.65] text-white/65 sm:text-[15px]">
          {paragraph}
        </p>
      ))}
    </section>
  );
}

export default function Blog1() {
  return (
    <div className="min-h-screen w-full overflow-hidden bg-[#050505] text-white">
      <main className="px-5 sm:px-10 lg:px-[6%]">
        <div className="mx-auto max-w-[1400px]">
          {/* Article Header */}
          <header className="pb-10 pt-12 sm:pb-12 sm:pt-14 lg:pt-14">
            <p className="mb-5 text-[10px] tracking-wide text-white/55">INSIGHTS / ARTICLE 01</p>

            <h1 className="max-w-[1150px] text-[38px] font-normal leading-[1.12] tracking-tight sm:text-[52px] md:text-[60px] lg:text-[64px]">
              How Digital Marketing Helps Businesses Grow Faster in Abu Dhabi’s Competitive Market
            </h1>

            <div className="mt-8 space-y-4 text-[10px] text-white/55 sm:text-[11px]">
              <p>Nazwin / May 20, 2025</p>
              <p>Digital Marketing / Abu Dhabi / Business</p>
            </div>
          </header>

          {/* Main Article Image */}
          <div className="mx-auto mb-14 w-full max-w-[620px] sm:mb-16">
            <img
              src={blogImage}
              alt="Abu Dhabi skyline at sunset"
              className="h-auto w-full object-cover"
            />
          </div>

          {/* Article Content */}
          <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-5 pb-10 sm:gap-10 lg:grid-cols-[110px_minmax(0,620px)] lg:gap-8">
            {/* Article Label */}
            <aside className="hidden lg:block">
              <p className="sticky top-8 text-[10px] text-white/55">IN THIS ARTICLE</p>
            </aside>

            {/* Article Body */}
            <article className="min-w-0">
              {articleSections.map((section, index) => (
                <ArticleSection key={index} section={section} />
              ))}

              {/* Back to Blogs */}
              <div className="pt-8 pb-12 sm:pt-10 sm:pb-16">
                <a
                  href="/insights"
                  className="inline-flex min-w-[165px] items-center justify-between gap-8 bg-white px-4 py-3 text-[11px] font-medium text-black no-underline transition hover:bg-purple-300"
                >
                  Back to all blogs
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                  >
                    <path d="M7 17 17 7M7 7h10v10" />
                  </svg>
                </a>
              </div>
            </article>
          </div>
        </div>
      </main>
    </div>
  );
}
