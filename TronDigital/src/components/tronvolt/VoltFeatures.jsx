const features = [
  {
    title: "Collaborative Workspaces",
    description:
      "Create dedicated spaces for teams, projects, and learning groups with real-time collaboration tools.",
    points: [
      "Real-time document editing",
      "Video conferencing integration",
      "Project management tools",
      "Team chat and messaging",
    ],
  },
  {
    title: "Learning Management",
    description:
      "Comprehensive learning platform with courses, assessments, and skill tracking for continuous growth.",
    points: [
      "Interactive course builder",
      "Progress tracking",
      "Certification programs",
      "Peer-to-peer learning",
    ],
  },
  {
    title: "AI-Powered Insights",
    description:
      "Leverage artificial intelligence to optimize workflows, suggest improvements, and automate routine tasks.",
    points: [
      "Smart task automation",
      "Performance analytics",
      "Personalized recommendations",
      "Predictive insights",
    ],
  },
];

const integrations = ["Slack", "Zoom", "Google Workspace", "Microsoft 365", "Figma", "GitHub"];

export default function VoltFeatures() {
  return (
    <section className="border-t border-white/15 bg-[#050505] px-5 py-12 text-white sm:px-10 sm:py-16 lg:px-[6%]">
      <div className="mx-auto max-w-[1400px]">
        {/* Section Heading */}
        <h2 className="max-w-[850px] text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
          Powerful Features for Digital Excellence
        </h2>

        <p className="mt-7 max-w-[600px] text-sm leading-[1.7] text-white/60 sm:text-base">
          Everything you need to collaborate, learn, and succeed in the digital landscape. Built for
          modern teams and forward-thinking individuals.
        </p>

        {/* Feature Cards */}
        <div className="mt-12 grid grid-cols-1 items-start gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-[16px] border border-white/10 bg-[#17121c] p-5 sm:p-[18px]"
            >
              <div className="mb-5 h-px w-6 bg-purple-300" />

              <h3 className="mb-3 text-[21px] font-semibold leading-[1.15] sm:text-[22px]">
                {feature.title}
              </h3>

              <p className="mb-4 text-[14px] leading-[1.55] text-white/65">{feature.description}</p>

              <div className="divide-y divide-white/10">
                {feature.points.map((point) => (
                  <div key={point} className="py-[10px] text-[12px] text-purple-200/85">
                    {point}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Seamless Integrations */}
        <div className="mt-20 border-y border-white/15 py-10 sm:mt-24 sm:py-12">
          <h2 className="text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Seamless Integrations
          </h2>

          <p className="mt-5 max-w-[580px] text-sm leading-[1.7] text-white/65 sm:text-base">
            Connect with your favorite tools and platforms for a unified workflow experience.
          </p>

          {/* Integration Pills */}
          <div className="mt-8 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
            {integrations.map((item) => (
              <div
                key={item}
                className="flex min-h-[44px] items-center justify-center rounded-full border border-white/15 px-3 py-3 text-center text-[12px] font-semibold transition hover:border-purple-300/60 hover:bg-purple-300/5"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
