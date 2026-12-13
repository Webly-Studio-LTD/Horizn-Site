import Reveal from "./Reveal";

const STEPS = [
  {
    icon: "🚗",
    title: "Just drive",
    desc: "Open Horizn and go. It runs quietly in the background and tracks your trip — no setup, no fuss.",
  },
  {
    icon: "⚡",
    title: "Earn points",
    desc: "Every mile banks points and XP. Level up, unlock perks, and build a streak that keeps you coming back.",
  },
  {
    icon: "🗺️",
    title: "Discover places",
    desc: "Roll into new areas to uncover hidden locations and routes. The map fills in as your world expands.",
  },
  {
    icon: "🏆",
    title: "Compete & climb",
    desc: "Take on weekly challenges, climb the leaderboards, and rep your club against the whole community.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how" className="relative overflow-hidden bg-bg py-20 scroll-mt-20 sm:py-32">
      <div className="topo" aria-hidden />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="eyebrow mb-4">How it works</p>
          <h2 className="display text-[clamp(2rem,5.5vw,3.25rem)] tracking-tight">
            From your driveway
            <br />
            <span className="grad-text-accent">to the leaderboard.</span>
          </h2>
          <p className="mt-5 max-w-lg text-base text-text-muted sm:text-lg">
            No gear, no gimmicks. Four steps turn an ordinary drive into something worth chasing.
          </p>
        </div>

        <ol className="relative mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {/* connecting line on desktop */}
          <div
            className="pointer-events-none absolute left-0 right-0 top-[2.75rem] hidden h-px lg:block"
            style={{ background: "linear-gradient(90deg, transparent, rgba(255,107,0,0.4) 15%, rgba(255,107,0,0.4) 85%, transparent)" }}
            aria-hidden
          />
          {STEPS.map((s, i) => (
            <li key={s.title} className="relative">
              <Reveal delay={i * 90}>
                <div className="card-grad card-hover relative h-full rounded-2xl p-6">
                  <div className="mb-5 flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent/15 text-2xl ring-1 ring-accent/30">
                      {s.icon}
                    </span>
                    <span className="text-5xl font-black leading-none text-white/[0.06]">
                      {i + 1}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold tracking-tight text-text">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-muted">{s.desc}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
