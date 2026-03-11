const neighborhoods = [
  {
    name: "Lakewood",
    city: "Austin, TX",
    medianPrice: "$685K",
    change: "+3.2%",
    listings: 23,
    followers: "2.8K",
    scores: { walkability: 8.2, schools: 9.0, dining: 7.4, safety: 8.5 },
    topReview: "Best neighborhood for families. The park on 5th is amazing.",
    reviewer: "Amy R.",
    years: 4,
  },
  {
    name: "South Congress",
    city: "Austin, TX",
    medianPrice: "$820K",
    change: "+5.1%",
    listings: 18,
    followers: "4.1K",
    scores: { walkability: 9.5, schools: 7.2, dining: 9.8, safety: 7.8 },
    topReview: "The food scene is unbeatable. Every weekend feels like a festival.",
    reviewer: "Tom K.",
    years: 6,
  },
  {
    name: "Mueller",
    city: "Austin, TX",
    medianPrice: "$550K",
    change: "+2.8%",
    listings: 31,
    followers: "1.9K",
    scores: { walkability: 8.8, schools: 8.5, dining: 6.9, safety: 9.2 },
    topReview: "New builds with great energy. Young families everywhere. Dog paradise.",
    reviewer: "Sarah L.",
    years: 2,
  },
];

function ScoreBar({ label, score }: { label: string; score: number }) {
  const width = (score / 10) * 100;
  return (
    <div className="flex items-center gap-2">
      <span className="text-[10px] text-slate-500 w-16 text-right">{label}</span>
      <div className="flex-1 h-1.5 bg-slate-800 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-indigo-400"
          style={{ width: `${width}%` }}
        />
      </div>
      <span className="text-[10px] text-slate-400 w-6">{score}</span>
    </div>
  );
}

export default function Neighborhoods() {
  return (
    <section id="neighborhoods" className="py-24 relative">
      <div className="absolute inset-0">
        <div className="absolute bottom-0 left-1/3 w-[600px] h-[400px] bg-emerald-500/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white">
            Know the <span className="gradient-text-cool">Neighborhood</span> Before You Buy
          </h2>
          <p className="mt-4 text-lg text-slate-400 max-w-2xl mx-auto">
            Vibe scores from verified residents. Stats from MLS data. Community
            conversations from people who actually live there.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {neighborhoods.map((hood) => (
            <div
              key={hood.name}
              className="glass rounded-2xl p-6 hover:bg-white/[0.08] transition-all duration-300 group"
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-xl font-bold text-white">{hood.name}</h3>
                  <p className="text-xs text-slate-500">{hood.city}</p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold text-white">{hood.medianPrice}</p>
                  <p className="text-xs text-emerald-400">
                    {hood.change} YoY
                  </p>
                </div>
              </div>

              {/* Stats row */}
              <div className="flex gap-4 mb-5 text-xs">
                <div className="glass rounded-lg px-3 py-1.5 text-center flex-1">
                  <p className="text-white font-bold">{hood.listings}</p>
                  <p className="text-slate-500">listings</p>
                </div>
                <div className="glass rounded-lg px-3 py-1.5 text-center flex-1">
                  <p className="text-white font-bold">{hood.followers}</p>
                  <p className="text-slate-500">followers</p>
                </div>
              </div>

              {/* Vibe Scores */}
              <div className="space-y-2 mb-5">
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                  Vibe Scores
                </p>
                <ScoreBar label="Walk" score={hood.scores.walkability} />
                <ScoreBar label="Schools" score={hood.scores.schools} />
                <ScoreBar label="Dining" score={hood.scores.dining} />
                <ScoreBar label="Safety" score={hood.scores.safety} />
              </div>

              {/* Top Review */}
              <div className="bg-slate-800/50 rounded-xl p-3">
                <p className="text-xs text-slate-300 italic leading-relaxed">
                  &ldquo;{hood.topReview}&rdquo;
                </p>
                <p className="text-[10px] text-slate-500 mt-2">
                  — {hood.reviewer} • Resident for {hood.years} years
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
