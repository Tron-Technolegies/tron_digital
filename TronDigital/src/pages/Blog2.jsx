import { Link } from "react-router-dom";
import blogImage from "../assets/img2.jpg";

const ArticleSection = ({ title, children }) => (
  <section className="mb-10">
    <h2 className="mb-4 text-2xl font-normal leading-tight sm:text-3xl">{title}</h2>
    <div className="space-y-4 text-sm leading-[1.75] text-white/65 sm:text-base">{children}</div>
  </section>
);

export default function Blog2() {
  return (
    <article className="min-h-screen bg-[#050505] px-5 pb-24 text-white sm:px-10 lg:px-[6%]">
      <div className="mx-auto max-w-[1400px]">
        {/* Article Header */}
        <div className="pt-14 sm:pt-16">
          <p className="mb-5 text-[10px] text-white/55">INSIGHTS / ARTICLE 02</p>

          <h1 className="max-w-[1100px] text-4xl font-normal leading-[1.12] tracking-tight sm:text-5xl lg:text-[60px]">
            SEO vs Google Ads: Which Is Better for Your Business in the UAE?
          </h1>

          <div className="mt-8 space-y-5 text-[10px] text-white/55">
            <p>Safa / May 20, 2025</p>
            <p>Google Ads / SEO / UAE</p>
          </div>
        </div>

        {/* Featured Image */}
        <div className="mx-auto mt-10 max-w-[730px]">
          <img
            src={blogImage}
            alt="Digital marketing analytics dashboard"
            className="h-auto w-full object-cover"
          />
        </div>

        {/* Article Content */}
        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-[1fr_2.1fr]">
          <p className="text-[9px] text-white/55">IN THIS ARTICLE</p>

          <div className="max-w-[650px]">
            <ArticleSection title="SEO vs Google Ads: Which Is Better for UAE Businesses?">
              <p>
                Whenever companies in the UAE desire to expand in the virtual world, one question is
                always asked: Is it worth spending on SEO or Google Ads?
              </p>
              <p>
                They are both strong digital marketing tools, but they work in different ways.
                Understanding this difference helps you choose the right strategy to achieve your
                business objectives.
              </p>
            </ArticleSection>

            <ArticleSection title="What Is SEO?">
              <p>
                SEO (Search Engine Optimization) is the process of ranking higher on Google without
                paying for clicks. SEO ensures that your website appears at the top of search
                results when users search for services related to your business.
              </p>

              <p>An Abu Dhabi professional SEO company focuses on:</p>

              <p>• Keyword research</p>
              <p>• On-page optimization</p>
              <p>• Technical SEO</p>
              <p>• Content creation</p>
              <p>• Link building</p>

              <p>SEO is a long-term approach that builds trust and authority over time.</p>

              <p>• Long-lasting results</p>
              <p>• Higher trust from users</p>
              <p>• Cost-effective over time</p>
              <p>• Consistent organic traffic</p>

              <p>
                Once your site reaches top rankings, it can generate leads continuously without
                paying per click.
              </p>
            </ArticleSection>

            <ArticleSection title="What Is Google Ads?">
              <p>
                Google Ads is a paid advertising platform where businesses compete to appear on the
                first page of search results. You pay per click when someone clicks on your
                advertisement.
              </p>

              <p>An efficient Google Ads company in Abu Dhabi helps businesses to:</p>

              <p>• Set up targeted campaigns</p>
              <p>• Control budgets</p>
              <p>• Track conversions</p>
              <p>• Optimize ads for better ROI</p>

              <p>Google Ads is ideal for gaining rapid visibility and quick leads.</p>

              <p>• Immediate results</p>
              <p>• Highly targeted audience</p>
              <p>• Full budget control</p>
              <p>• Best for promotions and product launches</p>
            </ArticleSection>

            <ArticleSection title="SEO vs Google Ads: Major Differences">
              {/* Add the comparison content here when available. */}
            </ArticleSection>

            <ArticleSection title="What Is More Beneficial for Your Business?">
              <p>The right choice depends on your business goals.</p>
              <p>• Choose SEO for long-term growth and stability.</p>
              <p>• Choose Google Ads if you need fast leads and quick visibility.</p>
              <p>• For best results, combine both strategies.</p>

              <p>
                Many UAE businesses achieve the highest ROI by using a balanced combination of SEO
                and Google Ads.
              </p>
            </ArticleSection>

            <ArticleSection title="Conclusion">
              <p>
                There is no one-size-fits-all solution. The best approach depends on your goals and
                budget. A balanced strategy provides steady traffic and faster conversions.
              </p>

              <p>
                Looking to choose the best strategy for your business? Work with a professional Abu
                Dhabi-based SEO and Google Ads firm to build a strategy that delivers real results.
              </p>

              <p>
                For more details, connect with an experienced digital marketing agency in Abu Dhabi
                and take your digital growth to the next level.
              </p>
            </ArticleSection>
          </div>
        </div>

        {/* Back Button */}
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
