const steps = [
  {
    number: "01",
    title: "Swipe & Discover",
    description:
      "Tell us your vibe in 60 seconds — swipe through 20 homes to train our AI. Then sit back as your personalized feed fills with homes that match your taste.",
    icon: "👆",
    detail: "Our Vibe Match™ engine learns from every interaction — likes, saves, time spent, even comments. The more you use it, the smarter your feed gets.",
  },
  {
    number: "02",
    title: "Like, Comment & Save",
    description:
      "Found a home you love? Double-tap to like it. Ask questions in the comments. Save it to a Dream Board. Share it with your partner in one tap.",
    icon: "❤️",
    detail: "Every property is a social post with real MLS data underneath. Reactions range from ❤️ Love It to 🤔 Overpriced — see what the crowd thinks.",
  },
  {
    number: "03",
    title: "Explore Neighborhoods",
    description:
      "Before you buy the house, know the neighborhood. Read resident reviews, check vibe scores, and join the local community feed.",
    icon: "🏘️",
    detail: "Verified residents rate walkability, schools, noise, dining, and more. See median prices, days on market, and trending stats — all in one place.",
  },
  {
    number: "04",
    title: "Connect & Decide",
    description:
      "Message agents directly, create Offer Circles with your family, and make decisions with social proof — not just spreadsheets.",
    icon: "🤝",
    detail: "Your agent becomes your content creator. Watch their open house livestreams, follow their picks, and schedule showings without leaving the app.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 relative">
      <div className="absolute inset-0">
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-coral-500/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white">
            How <span className="gradient-text">HomeFeed</span> Works
          </h2>
          <p className="mt-4 text-lg text-slate-400 max-w-2xl mx-auto">
            From first scroll to closing day — here&apos;s the journey.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {steps.map((step, index) => (
            <div
              key={step.number}
              className="glass rounded-2xl p-8 hover:bg-white/[0.08] transition-all duration-300 relative overflow-hidden group"
            >
              {/* Step number background */}
              <div className="absolute -top-4 -right-4 text-[120px] font-black text-white/[0.03] leading-none select-none">
                {step.number}
              </div>

              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500/20 to-coral-500/20 border border-indigo-500/20 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                    {step.icon}
                  </div>
                  <div>
                    <p className="text-xs font-bold text-indigo-400 uppercase tracking-wider">
                      Step {step.number}
                    </p>
                    <h3 className="text-xl font-bold text-white">{step.title}</h3>
                  </div>
                </div>

                <p className="text-slate-300 leading-relaxed mb-3">
                  {step.description}
                </p>

                <p className="text-sm text-slate-500 leading-relaxed">
                  {step.detail}
                </p>
              </div>

              {/* Connector line for non-last items */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute -bottom-8 left-1/2 w-px h-8 bg-gradient-to-b from-indigo-500/30 to-transparent" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
