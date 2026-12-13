import Link from "next/link";
import Footer from "@/components/Footer";
import GettingStartedNav from "@/components/getting-started/GettingStartedNav";
import { APP_STORE_URL } from "@/lib/config";

export const metadata = {
  title: "Getting Started — Horizn",
  description:
    "New to Horizn? Learn how to download the app, set up your account, and start earning XP on your very first drive.",
  alternates: { canonical: "https://www.horizn-app.com/getting-started" },
};

const steps = [
  {
    number: "01",
    title: "Download the app",
    body: "Horizn is free on the App Store for iPhone. Tap the link below to download it.",
    cta: { label: "Download on the App Store", href: APP_STORE_URL },
  },
  {
    number: "02",
    title: "Create your account",
    body: "Open the app and sign up with your email or continue with Apple or Google. Pick a username — this is how other drivers will find you on leaderboards and the map.",
  },
  {
    number: "03",
    title: "Set up your profile",
    body: "Add your car, a profile photo, and a short bio. Your car shows up on your public profile and is displayed to your club members.",
  },
  {
    number: "04",
    title: "Start your first drive",
    body: 'Hit the big "Start Drive" button before you set off. Horizn will track your route in the background — you can lock your phone and drive normally. End the drive when you arrive.',
  },
  {
    number: "05",
    title: "Earn XP & explore",
    body: "Every mile earns XP. Discover new areas, complete weekly challenges, and climb the leaderboards. The more you explore, the more you earn.",
  },
];

export default function GettingStartedPage() {
  return (
    <main className="min-h-screen bg-bg flex flex-col pt-16 sm:pt-20">

      <div className="flex-1 max-w-3xl mx-auto w-full px-5 sm:px-8 py-10 sm:py-16">
        <div className="mb-10">
          <p className="text-[11px] sm:text-xs font-semibold tracking-[0.3em] uppercase text-accent mb-3">
            Documentation
          </p>
          <h1 className="text-4xl font-extrabold tracking-tight text-text mb-6">
            Getting Started
          </h1>
          <GettingStartedNav />
        </div>

        <p className="text-text-muted text-base sm:text-lg leading-relaxed mb-12">
          Welcome to Horizn — the app that turns every drive into an adventure.
          Follow these five steps to go from zero to your first drive in under
          five minutes.
        </p>

        <ol className="space-y-8">
          {steps.map((step) => (
            <li
              key={step.number}
              className="relative flex gap-6 rounded-2xl bg-card border border-white/[0.06] p-6 sm:p-8"
            >
              <span
                className="shrink-0 text-4xl font-extrabold text-white/[0.06] leading-none select-none"
                aria-hidden
              >
                {step.number}
              </span>
              <div>
                <h2 className="text-lg font-bold text-text mb-2 tracking-tight">
                  {step.title}
                </h2>
                <p className="text-text-muted text-sm sm:text-base leading-relaxed">
                  {step.body}
                </p>
                {step.cta && (
                  <a
                    href={step.cta.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-2 rounded-full bg-accent hover:bg-accent-hover text-black text-sm font-semibold px-5 py-2 transition hover:scale-[1.02]"
                  >
                    {step.cta.label} →
                  </a>
                )}
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-12 flex items-center justify-between text-sm text-text-muted">
          <span />
          <Link
            href="/getting-started/features"
            className="inline-flex items-center gap-1 hover:text-accent transition-colors"
          >
            Next: Features →
          </Link>
        </div>
      </div>

      <Footer />
    </main>
  );
}
