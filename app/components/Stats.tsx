const stats = [
  { value: "50M+", label: "Zillow users who can't comment on a home", sublabel: "That changes now." },
  { value: "89%", label: "of agents use social media for leads", sublabel: "But on the wrong platforms." },
  { value: "53%", label: "of buyers start their journey on social", sublabel: "Give them a real estate feed." },
  { value: "4", label: "apps replaced by one", sublabel: "Zillow + Instagram + Nextdoor + Group Chat" },
];

export default function Stats() {
  return (
    <section className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="text-center glass rounded-2xl p-6 hover:bg-white/[0.08] transition-all"
            >
              <p className="text-4xl sm:text-5xl font-black gradient-text mb-2">
                {stat.value}
              </p>
              <p className="text-sm text-slate-300 font-medium">{stat.label}</p>
              <p className="text-xs text-slate-500 mt-1">{stat.sublabel}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
