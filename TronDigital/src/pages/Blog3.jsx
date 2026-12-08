import { Link } from "react-router-dom";
import blogImage from "../assets/img1.jpg";

const ArticleSection = ({ title, children }) => (
  <section className="mb-9">
    <h2 className="mb-4 text-2xl font-normal leading-tight sm:text-3xl">{title}</h2>
    <div className="space-y-4 text-sm leading-[1.75] text-white/65 sm:text-base">{children}</div>
  </section>
);

export default function Blog3() {
  return (
    <article className="min-h-screen bg-[#050505] px-5 pb-24 text-white sm:px-10 lg:px-[6%]">
      <div className="mx-auto max-w-[1400px]">
        {/* Article Header */}
        <div className="pt-14 sm:pt-16">
          <p className="mb-5 text-[10px] text-white/55">INSIGHTS / ARTICLE 03</p>

          <h1 className="max-w-[1100px] text-4xl font-normal leading-[1.12] tracking-tight sm:text-5xl lg:text-[60px]">
            Local SEO in Abu Dhabi: How to Rank Your Business on Google Maps
          </h1>

          <div className="mt-8 space-y-5 text-[10px] text-white/55">
            <p>Nazwin / May 20, 2025</p>
            <p>Abudhabi / Google Maps / Local SEO</p>
          </div>
        </div>

        {/* Featured Image */}
        <div className="mx-auto mt-10 max-w-[730px]">
          <img
            src={blogImage}
            alt="Local SEO and Google Maps navigation"
            className="h-auto w-full object-cover"
          />
        </div>

        {/* Article Content */}
        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-[1fr_2.1fr]">
          <p className="text-[9px] text-white/55">IN THIS ARTICLE</p>

          <div className="max-w-[650px]">
            <ArticleSection title="Local SEO in Abu Dhabi: How to Rank Higher on Google Maps">
              <p>
                When customers are looking for services within their vicinity, they usually turn to
                Google Maps as their starting point. A strong Google Maps ranking can generate
                high-quality local leads and increase foot traffic to your business.
              </p>
              <p>
                This is why the concept of Local SEO in Abu Dhabi is extremely important for growing
                businesses.
              </p>
            </ArticleSection>

            <ArticleSection title="What Is Local SEO?">
              <p>
                Local SEO focuses on improving your online visibility so that your business appears
                in local search results, especially on Google Maps.
              </p>

              <p>For example:</p>
              <p>• “Best salon near me”</p>
              <p>• “Abu Dhabi digital advertising and marketing business enterprise”</p>

              <p>
                Local SEO ensures that your business appears when users search for services in your
                area.
              </p>
            </ArticleSection>

            <ArticleSection title="The Importance of Google Maps Ranking">
              <p>Businesses that appear in top Google Maps positions receive:</p>
              <p>• More phone calls</p>
              <p>• More website visits</p>
              <p>• Higher trust</p>
              <p>• Better conversion rates</p>
              <p>Local users are usually ready to take action.</p>
            </ArticleSection>

            <ArticleSection title="How to Rank Higher on Google Maps in Abu Dhabi">
              <p>Make sure your profile includes:</p>
              <p>• Accurate business name</p>
              <p>• Full address and phone number</p>
              <p>• Correct business category</p>
              <p>• Updated photos</p>

              <p>Consistency across all platforms is key.</p>

              <p>Naturally include location-based keywords throughout your website, such as:</p>
              <p>• Abu Dhabi</p>
              <p>• UAE</p>
              <p>• Service + location combinations</p>

              <p>
                An experienced SEO firm in Abu Dhabi ensures this is done naturally, without keyword
                stuffing.
              </p>

              <p>
                Positive reviews improve rankings and credibility. Encourage satisfied clients to
                leave honest feedback and respond regularly to reviews.
              </p>

              <p>
                List your business in reputable local directories using the same business
                information. This helps Google verify your location and authority.
              </p>

              <p>Your website should include:</p>
              <p>• Dedicated local landing pages</p>
              <p>• Mobile-friendly design</p>
              <p>• Fast loading speed</p>
              <p>• Clear contact details</p>
            </ArticleSection>

            <ArticleSection title="Benefits of Local SEO">
              <p>• Higher local visibility</p>
              <p>• More qualified leads</p>
              <p>• Better brand trust</p>
              <p>• Increased foot traffic</p>

              <p>
                Local SEO is one of the most cost-effective digital marketing strategies for nearby
                customers.
              </p>
            </ArticleSection>

            <ArticleSection title="Conclusion">
              <p>
                Google Maps rankings are essential for businesses serving customers in Abu Dhabi.
                The right local SEO strategy helps your business stand out and attract
                ready-to-convert customers.
              </p>

              <p>
                Want to rank higher on Google Maps? Work with a reputable Abu Dhabi-based SEO firm
                and grow your local presence.
              </p>

              <p>
                Get in touch with us for complete local SEO solutions. For more details, connect
                with a results-focused digital marketing agency in Abu Dhabi and take your digital
                marketing to the next level.
              </p>
            </ArticleSection>
          </div>
        </div>

        {/* Back to Blogs */}
        <div className="mt-16">
          <Link
            to="/insights"
            className="inline-flex items-center justify-between gap-12 bg-white px-5 py-4 text-[11px] text-black no-underline transition hover:bg-purple-200"
          >
            Back to all blogs
            <span className="text-base">↗</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
