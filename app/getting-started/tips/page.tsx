import Link from "next/link";
import Footer from "@/components/Footer";
import GettingStartedNav from "@/components/getting-started/GettingStartedNav";

export const metadata = {
  title: "Tips & Scoring — Horizn",
  description:
    "Learn how XP is calculated, how challenges are scored, and how to maximise your ranking on Horizn.",
  alternates: { canonical: "https://www.horizn-app.com/getting-started/tips" },
};

const sections = [
  {
    title: "How XP is earned",
    items: [
      {
        label: "Miles driven",
        detail:
          "You earn XP for every mile you drive with Horizn active. The base rate applies to all drives — there's no minimum distance.",
      },
      {
        label: "New areas",
        detail:
          "Driving through a location you've never visited before gives a discovery bonus. The more unexplored the area, the bigger the bonus.",
      },
      {
        label: "Completing challenges",
        detail:
          "Weekly challenges pay out a fixed XP reward on completion. Completing all challenges in a week unlocks an end-of-week multiplier bonus.",
      },
      {
        label: "Daily streaks",
        detail:
          "Drive at least once per day to build a streak. Your streak multiplier grows the longer you keep it going — missing a day resets it to zero.",
      },
      {
        label: "Club activity",
        detail:
          "Being active in a club can earn bonus XP through club challenges and collective milestones.",
      },
    ],
  },
  {
    title: "Tips to maximise your rank",
    items: [
      {
        label: "Drive somewhere new every week",
        detail:
          "Discovery bonuses stack up fast. Even a short detour through an unexplored area is worth more than extra miles on the same familiar route.",
      },
      {
        label: "Don't skip a day",
        detail:
          "The daily streak multiplier compounds. A week-long streak will significantly outpace the same mileage with no streak.",
      },
      {
        label: "Finish all weekly challenges",
        detail:
          "Completing every challenge before Sunday midnight gives you the full weekly bonus. Check the challenge list on Monday and plan your drives around them.",
      },
      {
        label: "Join an active club",
        detail:
          "Club challenges give you additional XP opportunities beyond the main weekly set. Find a club that drives regularly.",
      },
      {
        label: "Start your drive before you move",
        detail:
          "Make sure you tap Start Drive before pulling away — any miles driven before the session starts won't be counted.",
      },
    ],
  },
  {
    title: "How leaderboards work",
    items: [
      {
        label: "Weekly reset",
        detail:
          "Leaderboards track XP earned in the current calendar week (Monday–Sunday). They reset at midnight on Monday and your position from the previous week is recorded in your history.",
      },
      {
        label: "Three boards",
        detail:
          "Global ranks every Horizn driver. Friends ranks only the people you follow. Club ranks your club members. Each is independent.",
      },
      {
        label: "Ties",
        detail:
          "If two drivers have the same XP, the tiebreaker is who reached that score first.",
      },
    ],
  },
];

export default function TipsPage() {
  return (
    <main className="min-h-screen bg-bg flex flex-col pt-16 sm:pt-20">

      <div className="flex-1 max-w-3xl mx-auto w-full px-5 sm:px-8 py-10 sm:py-16">
        <div className="mb-10">
          <p className="text-[11px] sm:text-xs font-semibold tracking-[0.3em] uppercase text-accent mb-3">
            Documentation
          </p>
          <h1 className="text-4xl font-extrabold tracking-tight text-text mb-6">
            Tips & Scoring
          </h1>
          <GettingStartedNav />
        </div>

        <p className="text-text-muted text-base sm:text-lg leading-relaxed mb-12">
          Here's exactly how XP and scoring work — and how to climb the
          leaderboards faster.
        </p>

        <div className="space-y-10">
          {sections.map((section) => (
            <section key={section.title}>
              <h2 className="text-xl font-bold text-text tracking-tight mb-5">
                {section.title}
              </h2>
              <ul className="space-y-4">
                {section.items.map((item) => (
                  <li
                    key={item.label}
                    className="rounded-2xl bg-card border border-white/[0.06] p-5 sm:p-6"
                  >
                    <div className="flex items-start gap-3">
                      <span
                        className="mt-1 shrink-0 w-1.5 h-1.5 rounded-full bg-accent"
                        aria-hidden
                      />
                      <div>
                        <p className="text-text font-semibold text-sm mb-1">
                          {item.label}
                        </p>
                        <p className="text-text-muted text-sm leading-relaxed">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <div className="mt-12 flex items-center justify-between text-sm text-text-muted">
          <Link
            href="/getting-started/features"
            className="inline-flex items-center gap-1 hover:text-accent transition-colors"
          >
            ← Features
          </Link>
          <Link
            href="/getting-started/faq"
            className="inline-flex items-center gap-1 hover:text-accent transition-colors"
          >
            Next: FAQ →
          </Link>
        </div>
      </div>

      <Footer />
    </main>
  );
}
