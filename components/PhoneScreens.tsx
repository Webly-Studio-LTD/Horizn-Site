function StatusBar({ time = "9:41" }: { time?: string }) {
  return (
    <div className="absolute top-0 left-0 right-0 flex items-center justify-between px-6 pt-3 pb-2 text-[11px] font-semibold text-white/90 z-10">
      <span>{time}</span>
      <div className="flex items-center gap-1">
        <span aria-hidden>●●●●</span>
        <svg width="14" height="10" viewBox="0 0 14 10" fill="none" aria-hidden>
          <rect x="0.5" y="0.5" width="11" height="9" rx="2" stroke="currentColor" />
          <rect x="2" y="2" width="8" height="6" rx="1" fill="currentColor" />
          <rect x="12.5" y="3" width="1.5" height="4" rx="0.5" fill="currentColor" />
        </svg>
      </div>
    </div>
  );
}

export function MapScreen({
  animated = false,
  uid = "map",
}: {
  animated?: boolean;
  uid?: string;
} = {}) {
  return (
    <div className="relative h-full w-full bg-[#0d0e0c]">
      <StatusBar />
      <svg
        viewBox="0 0 280 600"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 w-full h-full"
        aria-hidden
      >
        <defs>
          <radialGradient id="mapfade" cx="50%" cy="40%" r="70%">
            <stop offset="0%" stopColor="#15201a" />
            <stop offset="100%" stopColor="#070908" />
          </radialGradient>
        </defs>
        <rect width="280" height="600" fill="url(#mapfade)" />
        <g stroke="#2a2f2a" strokeWidth="6" strokeLinecap="round" fill="none">
          <path d="M-20 120 Q 80 180 160 140 T 320 200" />
          <path d="M-20 320 Q 100 280 180 340 T 320 320" />
          <path d="M40 -20 Q 80 200 60 380 T 100 620" />
          <path d="M220 -20 Q 200 180 230 340 T 200 620" />
        </g>
        <g stroke="#3d4a3e" strokeWidth="2" strokeLinecap="round" fill="none">
          <path d="M-20 120 Q 80 180 160 140 T 320 200" />
          <path d="M-20 320 Q 100 280 180 340 T 320 320" />
          <path d="M40 -20 Q 80 200 60 380 T 100 620" />
          <path d="M220 -20 Q 200 180 230 340 T 200 620" />
        </g>
        <path d="M-20 460 Q 100 420 200 480 T 320 460 L 320 620 L -20 620 Z" fill="#0a1418" opacity="0.7" />
        {/* active route — glow underlay + bright line the GPS marker follows */}
        <path
          d="M40 -20 Q 80 200 60 380 T 100 620"
          fill="none"
          stroke="rgba(255,107,0,0.18)"
          strokeWidth="9"
          strokeLinecap="round"
        />
        <path
          id={`${uid}-route`}
          d="M40 -20 Q 80 200 60 380 T 100 620"
          fill="none"
          stroke="rgba(255,138,31,0.85)"
          strokeWidth="3"
          strokeLinecap="round"
        />
        {animated && (
          <g>
            <circle r="15" fill="rgba(255,107,0,0.22)">
              <animateMotion dur="7s" repeatCount="indefinite" rotate="auto">
                <mpath href={`#${uid}-route`} />
              </animateMotion>
            </circle>
            <circle r="6.5" fill="#ff6b00" stroke="#fff" strokeWidth="2">
              <animateMotion dur="7s" repeatCount="indefinite" rotate="auto">
                <mpath href={`#${uid}-route`} />
              </animateMotion>
            </circle>
          </g>
        )}
      </svg>

      <Pin x={62} y={28} color="#4d9eff" label="JM" />
      <Pin x={28} y={48} color="#34d399" label="AK" />
      <Pin x={78} y={62} color="#f472b6" label="SR" />
      <Pin x={45} y={78} color="#fbbf24" label="TC" />

      <div
        className="absolute"
        style={{ left: "50%", top: "55%", transform: "translate(-50%, -50%)" }}
      >
        <span className="block w-10 h-10 rounded-full bg-accent/30 animate-ping absolute -inset-3" />
        <span className="relative block w-5 h-5 rounded-full bg-accent ring-4 ring-[#0d0e0c] shadow-[0_0_18px_rgba(255,107,0,0.7)]" />
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-4">
        <div className="rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md px-4 py-3 flex items-center justify-between">
          <div>
            <div className="text-[10px] text-text-muted uppercase tracking-widest">Today's drive</div>
            <div className="text-white text-base font-bold">42.6 mi · +1,280 pts</div>
          </div>
          <div className="h-8 w-8 rounded-full bg-accent/20 flex items-center justify-center text-accent text-sm">→</div>
        </div>
      </div>
    </div>
  );
}

function Pin({ x, y, color, label }: { x: number; y: number; color: string; label: string }) {
  return (
    <div
      className="absolute"
      style={{
        left: `${x}%`,
        top: `${y}%`,
        transform: "translate(-50%, -100%)",
      }}
      aria-hidden
    >
      <div
        className="w-7 h-7 rounded-full ring-2 ring-[#0d0e0c] flex items-center justify-center text-[10px] font-bold text-white shadow-lg"
        style={{ background: color }}
      >
        {label}
      </div>
      <div
        className="w-2 h-2 mx-auto -mt-0.5 rotate-45"
        style={{ background: color }}
      />
    </div>
  );
}

export function ChallengesScreen() {
  const items = [
    { title: "Drive 100 miles", pct: 78, reward: "+1,500", time: "4d left" },
    { title: "Visit 3 new cities", pct: 33, reward: "+800", time: "4d left" },
    { title: "Complete a night drive", pct: 100, reward: "+400", time: "Done" },
    { title: "Coastal route", pct: 12, reward: "+1,200", time: "4d left" },
    { title: "Highway hero", pct: 56, reward: "+600", time: "4d left" },
  ];
  return (
    <div className="relative h-full w-full bg-[#0a0a08]">
      <StatusBar />
      <div className="px-5 pt-12 pb-4">
        <div className="text-[10px] uppercase tracking-widest text-accent font-bold">This week</div>
        <h3 className="text-white text-xl font-extrabold mt-1">Challenges</h3>
      </div>
      <div className="px-4 space-y-3">
        {items.map((it, i) => (
          <div
            key={i}
            className="rounded-2xl bg-white/[0.03] border border-white/10 p-3"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="text-sm text-white font-semibold leading-tight">{it.title}</div>
              <div className={`text-[10px] font-bold ${it.pct === 100 ? "text-emerald-400" : "text-text-muted"}`}>
                {it.time}
              </div>
            </div>
            <div className="flex items-center justify-between mt-2 mb-1.5">
              <div className="text-[10px] text-text-muted">{it.pct}%</div>
              <div className="text-[10px] font-bold text-accent">{it.reward} pts</div>
            </div>
            <div className="h-1.5 w-full rounded-full bg-white/5 overflow-hidden">
              <div
                className="h-full rounded-full"
                style={{
                  width: `${it.pct}%`,
                  background:
                    it.pct === 100
                      ? "linear-gradient(90deg, #34d399, #10b981)"
                      : "linear-gradient(90deg, #ff6b00, #ff8c00)",
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function LeaderboardScreen() {
  const rows = [
    { rank: 1, name: "Marcus T.", pts: "48,200", you: false },
    { rank: 2, name: "Aisha K.", pts: "44,910", you: false },
    { rank: 3, name: "You", pts: "42,540", you: true },
    { rank: 4, name: "Diego R.", pts: "39,180", you: false },
    { rank: 5, name: "Sara M.", pts: "37,620", you: false },
    { rank: 6, name: "James P.", pts: "35,400", you: false },
    { rank: 7, name: "Lin Z.", pts: "32,860", you: false },
  ];
  return (
    <div className="relative h-full w-full bg-[#0a0a08]">
      <StatusBar />
      <div className="px-5 pt-12 pb-3">
        <div className="text-[10px] uppercase tracking-widest text-accent font-bold">Weekly</div>
        <h3 className="text-white text-xl font-extrabold mt-1">Leaderboard</h3>
        <div className="mt-3 flex gap-2">
          {["Friends", "Club", "Global"].map((t, i) => (
            <span
              key={t}
              className={`text-[10px] px-2.5 py-1 rounded-full font-semibold ${
                i === 0 ? "bg-accent text-black" : "bg-white/5 text-text-muted"
              }`}
            >
              {t}
            </span>
          ))}
        </div>
      </div>
      <div className="px-4 space-y-1.5">
        {rows.map((r) => (
          <div
            key={r.rank}
            className={`flex items-center gap-3 rounded-xl px-3 py-2.5 border ${
              r.you
                ? "bg-accent/10 border-accent/40"
                : "bg-white/[0.02] border-white/5"
            }`}
          >
            <div
              className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                r.you ? "bg-accent text-black" : "bg-white/5 text-text-muted"
              }`}
            >
              {r.rank}
            </div>
            <div className="flex-1 min-w-0">
              <div className={`text-sm font-semibold truncate ${r.you ? "text-accent" : "text-white"}`}>
                {r.name}
              </div>
            </div>
            <div className={`text-xs font-bold ${r.you ? "text-accent" : "text-text-muted"}`}>
              {r.pts}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ClubsScreen() {
  const clubs = [
    { name: "Midnight Run", members: 142, rank: 1, color: "#ff6b00" },
    { name: "Coastal Cruisers", members: 98, rank: 2, color: "#4d9eff" },
    { name: "Apex Society", members: 76, rank: 3, color: "#34d399" },
    { name: "Night Owls", members: 54, rank: 4, color: "#f472b6" },
  ];
  return (
    <div className="relative h-full w-full bg-[#0a0a08]">
      <StatusBar />
      <div className="px-5 pt-12 pb-3">
        <div className="text-[10px] uppercase tracking-widest text-accent font-bold">Your crew</div>
        <h3 className="text-white text-xl font-extrabold mt-1">Clubs</h3>
      </div>

      <div className="px-4">
        <div className="rounded-2xl bg-gradient-to-br from-accent/20 to-accent/5 border border-accent/30 p-4 mb-3">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-[10px] uppercase tracking-widest text-accent font-bold">Your club</div>
              <div className="text-white text-lg font-extrabold mt-0.5">Midnight Run</div>
            </div>
            <div className="text-right">
              <div className="text-white text-2xl font-black">#1</div>
              <div className="text-[10px] text-text-muted">this week</div>
            </div>
          </div>
          <div className="mt-3 flex -space-x-2">
            {["#4d9eff", "#34d399", "#f472b6", "#fbbf24", "#ff6b00"].map((c, i) => (
              <span key={i} className="h-6 w-6 rounded-full ring-2 ring-[#0a0a08]" style={{ background: c }} />
            ))}
            <span className="h-6 w-6 rounded-full ring-2 ring-[#0a0a08] bg-white/10 flex items-center justify-center text-[8px] text-white font-bold">
              +137
            </span>
          </div>
        </div>

        <div className="text-[10px] uppercase tracking-widest text-text-muted font-bold mb-2 px-1">
          Top clubs
        </div>
        <div className="space-y-1.5">
          {clubs.map((c) => (
            <div key={c.name} className="flex items-center gap-3 rounded-xl bg-white/[0.02] border border-white/5 px-3 py-2.5">
              <span className="w-6 text-center text-xs font-bold text-text-muted">{c.rank}</span>
              <span className="h-7 w-7 rounded-lg" style={{ background: c.color }} />
              <div className="flex-1 min-w-0">
                <div className="text-sm font-semibold text-white truncate">{c.name}</div>
                <div className="text-[10px] text-text-muted">{c.members} members</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ProfileScreen() {
  const badges = ["🏁", "🌙", "⛰️", "🌊", "⚡", "🏆"];
  return (
    <div className="relative h-full w-full bg-[#0a0a08]">
      <StatusBar />
      <div className="relative px-5 pt-12 pb-4">
        <div
          className="absolute inset-x-0 top-0 h-32"
          style={{ background: "radial-gradient(ellipse 80% 100% at 50% 0%, rgba(255,107,0,0.18), transparent 70%)" }}
        />
        <div className="relative flex items-center gap-3">
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent text-black text-xl font-black">
            TC
          </span>
          <div>
            <div className="text-white text-lg font-extrabold">You</div>
            <div className="text-[11px] text-accent font-semibold">Level 24 · Explorer</div>
          </div>
        </div>
      </div>

      <div className="px-4 grid grid-cols-3 gap-2 mb-4">
        {[
          { v: "42,540", l: "Points" },
          { v: "1,284", l: "Miles" },
          { v: "87", l: "Places" },
        ].map((s) => (
          <div key={s.l} className="rounded-xl bg-white/[0.03] border border-white/5 p-2.5 text-center">
            <div className="text-white text-base font-extrabold">{s.v}</div>
            <div className="text-[9px] uppercase tracking-wider text-text-muted">{s.l}</div>
          </div>
        ))}
      </div>

      <div className="px-5">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-[11px] font-semibold text-white">Level 24</span>
          <span className="text-[10px] text-text-muted">3,200 / 5,000 XP</span>
        </div>
        <div className="h-2 w-full rounded-full bg-white/5 overflow-hidden">
          <div className="h-full rounded-full" style={{ width: "64%", background: "linear-gradient(90deg,#ff6b00,#ff8c00)" }} />
        </div>
      </div>

      <div className="px-5 mt-4">
        <div className="text-[10px] uppercase tracking-widest text-text-muted font-bold mb-2">Achievements</div>
        <div className="grid grid-cols-6 gap-2">
          {badges.map((b, i) => (
            <span key={i} className="flex aspect-square items-center justify-center rounded-xl bg-white/[0.04] border border-white/5 text-lg">
              {b}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
