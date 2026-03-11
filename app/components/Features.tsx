const features = [
  {
    icon: "📱",
    title: "Property Feed",
    description:
      "Scroll through homes like Instagram posts. Double-tap to like, comment your thoughts, save to your Dream Boards. Every listing is a social experience.",
    color: "from-indigo-500 to-indigo-600",
  },
  {
    icon: "🎯",
    title: "Vibe Match™",
    description:
      "Our AI learns your taste from every like, save, and scroll. See a match percentage on every home. Get weekly digests of your top picks.",
    color: "from-coral-500 to-coral-600",
  },
  {
    icon: "🏘️",
    title: "Neighborhood Pages",
    description:
      "Every neighborhood has a page with vibe scores, stats, and a community feed. Verified residents rate walkability, schools, noise, and more.",
    color: "from-emerald-500 to-emerald-400",
  },
  {
    icon: "📌",
    title: "Dream Boards",
    description:
      "Save homes into themed collections — \"The Shortlist\", \"Mountain Getaways\", \"Fixer Uppers\". Share boards with your partner or agent.",
    color: "from-amber-500 to-amber-400",
  },
  {
    icon: "🎥",
    title: "Open House Live",
    description:
      "Agents livestream open houses with real-time Q&A. Can't be there? Watch from your couch and ask questions in the chat.",
    color: "from-indigo-400 to-indigo-500",
  },
  {
    icon: "🔨",
    title: "Flip Watch",
    description:
      "Follow renovation projects from purchase to sale. Before/during/after timelines with budget tracking. Get inspired or spot investments.",
    color: "from-coral-400 to-coral-500",
  },
  {
    icon: "🏆",
    title: "Agent Profiles",
    description:
      "Agents become creators with verified stats — homes sold, avg days to close, follower count. Find the right agent by their track record, not their ad budget.",
    color: "from-emerald-400 to-emerald-500",
  },
  {
    icon: "💰",
    title: "Price Prediction",
    description:
      "Guess what a home will sell for. See how your prediction stacks up. Build your accuracy score and learn the market while you play.",
    color: "from-amber-400 to-amber-500",
  },
  {
    icon: "⭐",
    title: "Resident Reviews",
    description:
      "Only verified residents can review neighborhoods. \"What's it actually like to live here?\" — answered by people who live there.",
    color: "from-indigo-500 to-indigo-400",
  },
  {
    icon: "🤝",
    title: "Offer Circles",
    description:
      "Create private groups around a property. Invite your partner, family, agent, and mortgage broker. Discuss, compare, and decide together.",
    color: "from-coral-500 to-coral-400",
  },
  {
    icon: "🗺️",
    title: "Map Search",
    description:
      "Full interactive map with filters, heat overlays, and draw-to-search. See price per sqft, days on market, and social engagement score by area.",
    color: "from-emerald-500 to-emerald-400",
  },
  {
    icon: "📊",
    title: "Social Proof",
    description:
      "See how many people liked a home. Read what they said. Check if 73% of viewers think it's overpriced. Data meets wisdom of the crowd.",
    color: "from-amber-500 to-amber-400",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24 relative">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-indigo-500/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white">
            Everything You Need,{" "}
            <span className="gradient-text">Nothing You Don&apos;t</span>
          </h2>
          <p className="mt-4 text-lg text-slate-400 max-w-2xl mx-auto">
            One app replaces four. Search like Redfin, scroll like Instagram,
            discuss like Nextdoor, and share like a group chat.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="glass rounded-2xl p-6 hover:bg-white/[0.08] transition-all duration-300 group cursor-default"
            >
              <div
                className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform`}
              >
                {feature.icon}
              </div>
              <h3 className="text-lg font-bold text-white mb-2">{feature.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
