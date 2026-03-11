const personas = [
  {
    emoji: "🏠",
    title: "Home Buyers",
    tagline: "Find your next home through a feed, not a search box.",
    benefits: [
      "Scroll a personalized feed that learns your taste",
      "Get neighborhood intel from actual residents",
      "Save homes to Dream Boards and share with your partner",
      "See what others think — likes, comments, and reactions",
      "Connect with agents who have verified track records",
    ],
    gradient: "from-indigo-500 to-indigo-600",
    bgGlow: "bg-indigo-500/10",
  },
  {
    emoji: "🏆",
    title: "Real Estate Agents",
    tagline: "Build an audience. Close more deals.",
    benefits: [
      "Become a content creator with a verified profile",
      "Livestream open houses to remote buyers",
      "Earn \"Top Agent\" badges by neighborhood",
      "Get leads from engaged followers, not cold ads",
      "Analytics dashboard: reach, saves, and inquiries",
    ],
    gradient: "from-coral-500 to-coral-600",
    bgGlow: "bg-coral-500/10",
  },
  {
    emoji: "📈",
    title: "Real Estate Investors",
    tagline: "Spot opportunities before anyone else.",
    benefits: [
      "Follow Flip Watch projects from purchase to sale",
      "Track neighborhood trends and price movements",
      "Play the Price Prediction game to sharpen instincts",
      "See social engagement as a leading market indicator",
      "Premium analytics: ROI calculators and market heat maps",
    ],
    gradient: "from-emerald-500 to-emerald-400",
    bgGlow: "bg-emerald-500/10",
  },
];

export default function ForYou() {
  return (
    <section id="for-you" className="py-24 relative">
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-indigo-500/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white">
            Built for <span className="gradient-text">Everyone</span> in Real Estate
          </h2>
          <p className="mt-4 text-lg text-slate-400 max-w-2xl mx-auto">
            Whether you&apos;re browsing, buying, selling, or investing — HomeFeed
            changes how you experience real estate.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {personas.map((persona) => (
            <div
              key={persona.title}
              className="glass rounded-2xl overflow-hidden hover:bg-white/[0.08] transition-all duration-300 group"
            >
              {/* Header */}
              <div className={`bg-gradient-to-r ${persona.gradient} p-6`}>
                <div className="text-4xl mb-3">{persona.emoji}</div>
                <h3 className="text-2xl font-bold text-white">{persona.title}</h3>
                <p className="text-white/80 text-sm mt-1">{persona.tagline}</p>
              </div>

              {/* Benefits */}
              <div className="p-6">
                <ul className="space-y-3">
                  {persona.benefits.map((benefit, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="mt-1 w-5 h-5 rounded-full bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center flex-shrink-0">
                        <svg
                          className="w-3 h-3 text-indigo-400"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={3}
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                      </span>
                      <span className="text-sm text-slate-300">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
