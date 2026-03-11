export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background gradients */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-coral-500/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-600/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Copy */}
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-sm text-indigo-300 mb-6">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Coming Soon — Join the Waitlist
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-tight tracking-tight">
              <span className="text-white">Scroll Homes</span>
              <br />
              <span className="gradient-text">Like Your Feed</span>
            </h1>

            <p className="mt-6 text-lg sm:text-xl text-slate-400 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Instagram meets Redfin. Like, comment, and save homes. Discover neighborhoods
              through real resident reviews. Find your dream home through a feed that
              learns your taste.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a
                href="#waitlist"
                className="px-8 py-4 bg-gradient-to-r from-indigo-500 to-indigo-600 hover:from-indigo-400 hover:to-indigo-500 text-white rounded-full text-lg font-semibold transition-all shadow-xl shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:-translate-y-0.5"
              >
                Join the Waitlist
              </a>
              <a
                href="#features"
                className="px-8 py-4 glass hover:bg-white/10 text-white rounded-full text-lg font-semibold transition-all"
              >
                See Features
              </a>
            </div>

            {/* Social Proof */}
            <div className="mt-10 flex items-center gap-6 justify-center lg:justify-start">
              <div className="flex -space-x-2">
                {[
                  "bg-indigo-500",
                  "bg-coral-500",
                  "bg-emerald-500",
                  "bg-amber-500",
                  "bg-indigo-400",
                ].map((bg, i) => (
                  <div
                    key={i}
                    className={`w-8 h-8 rounded-full ${bg} border-2 border-slate-950 flex items-center justify-center text-xs text-white font-bold`}
                  >
                    {["J", "M", "S", "A", "K"][i]}
                  </div>
                ))}
              </div>
              <p className="text-sm text-slate-400">
                <span className="text-white font-semibold">2,400+</span> people on the waitlist
              </p>
            </div>
          </div>

          {/* Right: App Mockup */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="relative animate-float">
              {/* Phone frame */}
              <div className="w-72 sm:w-80 rounded-[2.5rem] bg-slate-900 border border-slate-700 p-3 shadow-2xl shadow-indigo-500/10">
                {/* Screen */}
                <div className="rounded-[2rem] overflow-hidden bg-slate-950">
                  {/* Status bar */}
                  <div className="flex items-center justify-between px-6 py-2 text-xs text-slate-400">
                    <span>9:41</span>
                    <div className="flex gap-1">
                      <span>📶</span>
                      <span>🔋</span>
                    </div>
                  </div>

                  {/* App header */}
                  <div className="px-4 py-3 border-b border-slate-800">
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-bold text-white">
                        Home<span className="text-indigo-400">Feed</span>
                      </span>
                      <div className="flex gap-3 text-slate-400">
                        <span>❤️</span>
                        <span>💬</span>
                      </div>
                    </div>
                  </div>

                  {/* Property Card */}
                  <div className="p-3">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-7 h-7 rounded-full bg-indigo-500 flex items-center justify-center text-xs text-white font-bold">J</div>
                      <div>
                        <p className="text-xs font-semibold text-white">Jane Smith</p>
                        <p className="text-[10px] text-slate-500">Keller Williams • Austin</p>
                      </div>
                    </div>

                    {/* Photo */}
                    <div className="rounded-xl overflow-hidden bg-gradient-to-br from-indigo-900/50 to-slate-800 aspect-[4/3] flex items-end p-3 relative">
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      <div className="absolute top-3 right-3 px-2 py-0.5 bg-emerald-500/90 rounded-full text-[10px] font-bold text-white">
                        NEW
                      </div>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-6xl opacity-30">🏠</div>
                      </div>
                      <div className="relative z-10">
                        <p className="text-white font-bold text-sm">$725,000</p>
                        <p className="text-white/70 text-[10px]">4 bd • 3 ba • 2,400 sqft</p>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-4 mt-2 text-sm">
                      <span className="text-coral-500">❤️ 847</span>
                      <span className="text-slate-400">💬 23</span>
                      <span className="text-slate-400">📤</span>
                      <span className="ml-auto text-slate-400">🔖</span>
                    </div>

                    <p className="text-xs text-slate-400 mt-1">1247 Oak Valley Dr, Austin TX</p>

                    {/* Comments preview */}
                    <div className="mt-2 space-y-1">
                      <p className="text-[10px] text-slate-400">
                        <span className="text-white font-semibold">mike_b</span> That kitchen island 😍
                      </p>
                      <p className="text-[10px] text-slate-500">View all 23 comments</p>
                    </div>
                  </div>

                  {/* Bottom nav */}
                  <div className="flex items-center justify-around py-3 border-t border-slate-800 text-xs text-slate-500">
                    <span className="text-indigo-400 font-semibold">🏠</span>
                    <span>🔍</span>
                    <span>➕</span>
                    <span>💬</span>
                    <span>👤</span>
                  </div>
                </div>
              </div>

              {/* Floating badges */}
              <div className="absolute -left-16 top-20 glass rounded-xl px-3 py-2 animate-slide-left" style={{ animationDelay: "0.5s" }}>
                <p className="text-xs font-semibold text-white">🏘️ Lakewood</p>
                <p className="text-[10px] text-emerald-400">9.1 Walkability</p>
              </div>

              <div className="absolute -right-12 top-40 glass rounded-xl px-3 py-2 animate-slide-right" style={{ animationDelay: "0.8s" }}>
                <p className="text-xs font-semibold text-white">🎯 94% Match</p>
                <p className="text-[10px] text-indigo-400">Vibe Match™</p>
              </div>

              <div className="absolute -left-10 bottom-32 glass rounded-xl px-3 py-2 animate-slide-left" style={{ animationDelay: "1.1s" }}>
                <p className="text-xs font-semibold text-coral-400">🔥 Trending</p>
                <p className="text-[10px] text-slate-400">847 likes today</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
