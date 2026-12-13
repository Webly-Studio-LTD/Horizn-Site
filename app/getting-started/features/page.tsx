import Link from "next/link";
import Footer from "@/components/Footer";
import GettingStartedNav from "@/components/getting-started/GettingStartedNav";

export const metadata = {
  title: "Features — Horizn",
  description:
    "Explore everything Horizn has to offer — live maps, weekly challenges, leaderboards, clubs, and more.",
  alternates: { canonical: "https://www.horizn-app.com/getting-started/features" },
};

const features = [
  {
    icon: "🗺️",
    title: "Live Map",
    summary: "See your crew in real time.",
    body: "When your friends have location sharing enabled, their pins appear on the map and update live as they drive. You can tap a friend's pin to see their speed, current road, and how long they've been driving. Your own location is only shared when you choose to enable it in Settings.",
  },
  {
    icon: "⚡",
    title: "Weekly Challenges",
    summary: "New objectives every Monday.",
    body: "Each week Horizn drops a fresh set of challenges — drive a certain distance, hit a new location, explore a new area, or beat a friend's time on a segment. Challenges reset at midnight every Monday. Complete them all for a bonus XP multiplier at the end of the week.",
  },
  {
    icon: "🏆",
    title: "Leaderboards",
    summary: "Compete at every level.",
    body: "There are three leaderboards: Global (every Horizn driver), Friends (people you follow), and Club (your club members). Leaderboards rank by total XP earned in the current week. At the end of each week, your position is locked and rewards are issued before the board resets.",
  },
  {
    icon: "🏎️",
    title: "Clubs",
    summary: "Drive together, dominate together.",
    body: "Create a club or request to join an existing one. Clubs have their own leaderboard, a shared feed of drives, and club-specific challenges. Club admins can set a club emblem, description, and privacy settings. Public clubs are discoverable in search; private clubs require an invite.",
  },
  {
    icon: "🎯",
    title: "XP & Achievements",
    summary: "Every mile counts.",
    body: "You earn XP for every mile driven, with bonuses for completing challenges, driving in new areas, and maintaining a daily streak. Achievements are one-time milestones — first drive, first club, first leaderboard top 10. They live permanently on your profile.",
  },
  {
    icon: "📍",
    title: "Location Discovery",
    summary: "Unlock the map as you explore.",
    body: "Horizn tracks which areas you've driven through and builds a personal exploration map on your profile. Drive somewhere new and it gets added to your map. Some challenges require you to visit specific locations or reach a certain exploration percentage in a region.",
  },
];

export default function FeaturesPage() {
  return (
    <main className="min-h-screen bg-bg flex flex-col pt-16 sm:pt-20">

      <div className="flex-1 max-w-3xl mx-auto w-full px-5 sm:px-8 py-10 sm:py-16">
        <div className="mb-10">
          <p className="text-[11px] sm:text-xs font-semibold tracking-[0.3em] uppercase text-accent mb-3">
            Documentation
          </p>
          <h1 className="text-4xl font-extrabold tracking-tight text-text mb-6">
            Features
          </h1>
          <GettingStartedNav />
        </div>

        <p className="text-text-muted text-base sm:text-lg leading-relaxed mb-12">
          Here's a full breakdown of everything inside Horizn — what each
          feature does and how to get the most out of it.
        </p>

        <div className="space-y-6">
          {features.map((f) => (
            <article
              key={f.title}
              className="rounded-2xl bg-card border border-white/[0.06] p-6 sm:p-8"
            >
              <div className="flex items-start gap-4">
                <span className="text-4xl leading-none shrink-0" aria-hidden>
                  {f.icon}
                </span>
                <div>
                  <h2 className="text-xl font-bold text-text tracking-tight mb-0.5">
                    {f.title}
                  </h2>
                  <p className="text-accent text-sm font-medium mb-3">
                    {f.summary}
                  </p>
                  <p className="text-text-muted text-sm sm:text-base leading-relaxed">
                    {f.body}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 flex items-center justify-between text-sm text-text-muted">
          <Link
            href="/getting-started"
            className="inline-flex items-center gap-1 hover:text-accent transition-colors"
          >
            ← Setup
          </Link>
          <Link
            href="/getting-started/tips"
            className="inline-flex items-center gap-1 hover:text-accent transition-colors"
          >
            Next: Tips & Scoring →
          </Link>
        </div>
      </div>

      <Footer />
    </main>
  );
}
