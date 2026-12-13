import Link from "next/link";
import Footer from "@/components/Footer";
import GettingStartedNav from "@/components/getting-started/GettingStartedNav";

export const metadata = {
  title: "FAQ — Horizn",
  description:
    "Frequently asked questions about the Horizn driving app — cost, privacy, battery, Android, and more.",
  alternates: { canonical: "https://www.horizn-app.com/getting-started/faq" },
};

const faqs = [
  {
    q: "Is Horizn free?",
    a: "Yes. Horizn is free to download, and the core app — tracking drives, earning XP, clubs and leaderboards — is free to use. Horizn Pro is an optional upgrade that adds live fuel prices on the map, advanced cruise stats, photo spots, fuel stops on cruises and creating car meets.",
  },
  {
    q: "Is Horizn available on Android?",
    a: "Not yet on general release. Horizn is live on iPhone now, and the Android version is in testing on Google Play. Join the waitlist on the homepage to hear when it's out.",
  },
  {
    q: "Where do I download Horizn?",
    a: "On the App Store — search for \"Horizn Drive\" or tap any Download on the App Store button on this site. It's free on iPhone.",
  },
  {
    q: "Will Horizn drain my battery?",
    a: "Horizn uses background GPS while a drive is active, which does use battery. We've optimised the location tracking to be as efficient as possible. We recommend plugging into your car charger during longer drives.",
  },
  {
    q: "Can other people see my location?",
    a: "Only if you choose to share it. Location sharing is opt-in. You control whether friends can see your live position, and you can turn it off at any time in Settings → Privacy.",
  },
  {
    q: "Does Horizn work without mobile data?",
    a: "Drive tracking works offline — your route and XP are saved locally and sync when you reconnect. The map, leaderboards, and challenges require an internet connection.",
  },
  {
    q: "What counts as a valid drive?",
    a: "Any drive you start and end manually inside the app counts. There's no minimum distance. Horizn detects if the device is stationary and will pause tracking automatically.",
  },
  {
    q: "How do I create or join a club?",
    a: "Go to the Clubs tab in the app. You can search for public clubs by name or create your own. Private clubs require an invite link from a club admin.",
  },
  {
    q: "How do I delete my account?",
    a: "Go to Settings → Account → Delete Account. This permanently removes your profile, drives, and data within 30 days. This action cannot be undone.",
  },
  {
    q: "I found a bug. How do I report it?",
    a: "Email us at hello@horizn.app with a description of what happened and your device model. If you can include a screenshot, even better.",
  },
];

export default function FAQPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };

  return (
    <main className="min-h-screen bg-bg flex flex-col pt-16 sm:pt-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="flex-1 max-w-3xl mx-auto w-full px-5 sm:px-8 py-10 sm:py-16">
        <div className="mb-10">
          <p className="text-[11px] sm:text-xs font-semibold tracking-[0.3em] uppercase text-accent mb-3">
            Documentation
          </p>
          <h1 className="text-4xl font-extrabold tracking-tight text-text mb-6">
            FAQ
          </h1>
          <GettingStartedNav />
        </div>

        <p className="text-text-muted text-base sm:text-lg leading-relaxed mb-12">
          Answers to the most common questions about Horizn.
        </p>

        <dl className="space-y-4">
          {faqs.map(({ q, a }) => (
            <div
              key={q}
              className="rounded-2xl bg-card border border-white/[0.06] p-6 sm:p-7"
            >
              <dt className="text-text font-bold mb-2">{q}</dt>
              <dd className="text-text-muted text-sm sm:text-base leading-relaxed">
                {a}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-12 p-6 rounded-2xl border border-accent/20 bg-accent/5 text-center">
          <p className="text-text font-semibold mb-1">Still have questions?</p>
          <p className="text-text-muted text-sm mb-4">
            We're happy to help. Drop us a message.
          </p>
          <a
            href="mailto:hello@horizn.app"
            className="inline-flex items-center gap-2 rounded-full bg-accent hover:bg-accent-hover text-black text-sm font-semibold px-5 py-2 transition hover:scale-[1.02]"
          >
            hello@horizn.app
          </a>
        </div>

        <div className="mt-12 flex items-center justify-between text-sm text-text-muted">
          <Link
            href="/getting-started/tips"
            className="inline-flex items-center gap-1 hover:text-accent transition-colors"
          >
            ← Tips & Scoring
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-1 hover:text-accent transition-colors"
          >
            Back to home →
          </Link>
        </div>
      </div>

      <Footer />
    </main>
  );
}
