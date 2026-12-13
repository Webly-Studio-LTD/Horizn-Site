import Reveal from "./Reveal";

const features = [
  {
    icon: "🗺️",
    title: "Live Map",
    desc: "See where your crew is in real time. Friend pins update live as they drive.",
  },
  {
    icon: "⚡",
    title: "Weekly Challenges",
    desc: "New challenges every Monday. Drive further, explore more, earn more.",
  },
  {
    icon: "🏆",
    title: "Leaderboards",
    desc: "Compete with friends, your club, or the entire Horizn community.",
  },
  {
    icon: "🏎️",
    title: "Clubs",
    desc: "Create or join a club. Build your crew. Dominate the rankings together.",
  },
  {
    icon: "🎖️",
    title: "Levels & Achievements",
    desc: "Bank XP on every drive. Unlock badges and climb from rookie to legend.",
  },
  {
    icon: "📱",
    title: "Native iOS & Android",
    desc: "Built for your phone. Feels like it came with it. Light on battery.",
  },
];

export default function Features() {
  return (
    <section className="relative bg-bg py-16 sm:py-32" aria-label="Features">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <p className="eyebrow mb-4">Features</p>
          <h2 className="display text-[clamp(2rem,5.5vw,3.25rem)] tracking-tight">
            Everything you'd expect.
            <br />
            <span className="text-text-muted">Nothing you don't.</span>
          </h2>
        </div>

        <ul className="mt-14 grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <li key={f.title} className="h-full">
              <Reveal delay={i * 60} className="h-full">
                <article className="card-grad card-hover group relative h-full overflow-hidden rounded-2xl p-6 sm:p-7">
                  <span
                    className="absolute bottom-6 left-0 top-6 w-[2px] rounded-r-full bg-accent opacity-0 transition-opacity group-hover:opacity-100"
                    aria-hidden
                  />
                  <div
                    className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/[0.04] text-2xl ring-1 ring-white/5 transition group-hover:ring-accent/30"
                    aria-hidden
                  >
                    {f.icon}
                  </div>
                  <h3 className="mb-2 text-xl font-bold tracking-tight text-text">{f.title}</h3>
                  <p className="text-[15px] leading-relaxed text-text-muted">{f.desc}</p>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
