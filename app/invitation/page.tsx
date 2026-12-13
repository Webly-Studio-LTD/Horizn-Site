import Footer from "@/components/Footer";
import { APP_STORE_URL } from "@/lib/config";

export const metadata = {
  title: "You've Been Invited — Horizn",
  description:
    "You've been invited to Horizn — open-world driving, in real life. Download it free on the App Store.",
  alternates: { canonical: "https://www.horizn-app.com/invitation" },
  robots: { index: false, follow: false },
};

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
    icon: "🎯",
    title: "XP & Achievements",
    desc: "Every mile counts. Earn XP, unlock achievements, and level up your profile.",
  },
  {
    icon: "📱",
    title: "Native iOS",
    desc: "Built for your phone. Feels like it came with it.",
  },
];

export default function InvitationPage() {
  return (
    <main className="min-h-screen bg-bg flex flex-col">
      {/* Background */}
      <div className="speed-lines opacity-40 fixed inset-0 pointer-events-none" aria-hidden />
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% 0%, rgba(255,107,0,0.10), transparent 70%)",
        }}
        aria-hidden
      />

      {/* Hero — invitation + download */}
      <section className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-5 sm:px-8 py-24 min-h-[80svh]">
        <p className="text-[11px] sm:text-xs font-semibold tracking-[0.3em] uppercase text-accent mb-5">
          Your invite
        </p>

        <h1 className="font-extrabold text-text leading-[1.05] tracking-tight text-[clamp(2.75rem,8vw,5.5rem)] max-w-3xl">
          You've been
          <br />
          <span className="bg-gradient-to-br from-accent via-accent to-accent-hover bg-clip-text text-transparent">
            invited.
          </span>
        </h1>

        <p className="mt-6 max-w-md text-base sm:text-lg text-text-muted leading-relaxed">
          Horizn is live on the App Store. Download it free, start your first
          drive and join the crew on the map.
        </p>

        {/* Download button — centrepiece */}
        <div className="mt-12 flex flex-col items-center gap-4">
          <a
            href={APP_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="cta-glow inline-flex items-center gap-3 bg-accent hover:bg-accent-hover text-black font-bold px-10 py-5 rounded-full text-lg transition transform hover:scale-[1.03] active:scale-[0.99] shadow-[0_0_40px_rgba(255,107,0,0.3)]"
          >
            <svg viewBox="0 0 24 24" className="w-6 h-6 fill-black" aria-hidden>
              <path d="M16.365 1.43c0 1.14-.41 2.13-1.23 2.97-.99 1.02-2.18 1.62-3.5 1.51-.13-1.16.43-2.34 1.18-3.13.83-.86 2.21-1.5 3.55-1.59zm4.06 17.06c-.74 1.06-1.5 2.12-2.7 2.14-1.18.02-1.56-.7-2.91-.7-1.36 0-1.78.68-2.9.72-1.16.04-2.04-1.13-2.79-2.18-1.52-2.13-2.7-6.04-1.13-8.66.79-1.32 2.21-2.16 3.74-2.18 1.14-.02 2.21.77 2.91.77.7 0 2.01-.95 3.39-.81.58.02 2.21.23 3.26 1.78-2.93 1.6-2.45 5.95.13 7.12-.42 1.36-.99 2.69-1 4z" />
            </svg>
            Download on the App Store
          </a>
          <p className="text-xs text-text-muted">
            Free on iPhone &mdash; requires iOS 15.1 or later
          </p>
        </div>

        {/* Scroll cue */}
        <div className="mt-20 hidden sm:flex flex-col items-center gap-2 text-text-muted/50 text-xs tracking-widest uppercase" aria-hidden>
          What's inside
          <span className="h-8 w-px bg-gradient-to-b from-text-muted/40 to-transparent" />
        </div>
      </section>

      {/* App info */}
      <section className="relative z-10 bg-bg border-t border-white/[0.06] py-20 sm:py-28 px-5 sm:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-[11px] sm:text-xs font-semibold tracking-[0.3em] uppercase text-accent mb-4">
              What is Horizn?
            </p>
            <h2 className="font-extrabold text-text leading-[1.05] tracking-tight text-[clamp(1.75rem,4.5vw,2.75rem)]">
              Every drive is an adventure.
              <br />
              <span className="text-text-muted">Horizn makes it official.</span>
            </h2>
            <p className="mt-5 max-w-xl mx-auto text-text-muted text-base sm:text-lg leading-relaxed">
              Horizn turns your real-world drives into a game. Earn XP, complete
              challenges, discover new roads, and compete with friends — all
              from your phone.
            </p>
          </div>

          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {features.map((f) => (
              <li key={f.title}>
                <article className="h-full rounded-2xl bg-card border border-white/[0.06] p-6 sm:p-7 hover:border-white/[0.12] hover:-translate-y-0.5 transition-all duration-300">
                  <div className="text-3xl mb-4 leading-none" aria-hidden>
                    {f.icon}
                  </div>
                  <h3 className="text-lg font-bold text-text mb-2 tracking-tight">
                    {f.title}
                  </h3>
                  <p className="text-text-muted text-sm leading-relaxed">
                    {f.desc}
                  </p>
                </article>
              </li>
            ))}
          </ul>

          {/* Second download CTA */}
          <div className="mt-16 text-center">
            <a
              href={APP_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-glow inline-flex items-center gap-3 bg-accent hover:bg-accent-hover text-black font-bold px-8 py-4 rounded-full text-base transition transform hover:scale-[1.02] active:scale-[0.99]"
            >
              <svg viewBox="0 0 24 24" className="w-5 h-5 fill-black" aria-hidden>
                <path d="M16.365 1.43c0 1.14-.41 2.13-1.23 2.97-.99 1.02-2.18 1.62-3.5 1.51-.13-1.16.43-2.34 1.18-3.13.83-.86 2.21-1.5 3.55-1.59zm4.06 17.06c-.74 1.06-1.5 2.12-2.7 2.14-1.18.02-1.56-.7-2.91-.7-1.36 0-1.78.68-2.9.72-1.16.04-2.04-1.13-2.79-2.18-1.52-2.13-2.7-6.04-1.13-8.66.79-1.32 2.21-2.16 3.74-2.18 1.14-.02 2.21.77 2.91.77.7 0 2.01-.95 3.39-.81.58.02 2.21.23 3.26 1.78-2.93 1.6-2.45 5.95.13 7.12-.42 1.36-.99 2.69-1 4z" />
              </svg>
              Get the App — It's Free
            </a>
          </div>
        </div>
      </section>

      <div className="relative z-10">
        <Footer />
      </div>
    </main>
  );
}
