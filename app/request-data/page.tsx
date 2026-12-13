import Link from "next/link";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Request Your Data — Horizn",
  description:
    "Request a copy of all the personal data Horizn holds about you. We will respond within 30 days.",
  alternates: { canonical: "https://www.horizn-app.com/request-data" },
  robots: { index: true, follow: true },
};

export default function RequestDataPage() {
  return (
    <main className="min-h-screen bg-bg flex flex-col">
      <article className="flex-1 max-w-2xl mx-auto w-full px-5 sm:px-8 pt-28 pb-16 sm:pt-32">
        <h1 className="text-4xl font-extrabold tracking-tight text-text mb-2">
          Request Your Data
        </h1>
        <p className="text-text-muted mb-10">
          Request a copy of the personal data Horizn holds about you.
        </p>

        <div className="space-y-8 text-text-muted leading-relaxed">
          <section>
            <h2 className="text-lg font-bold text-text mb-3">What's included</h2>
            <p className="text-sm sm:text-base mb-4">
              Your data export will include everything Horizn holds about you:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
              <li>Account details (email, username, profile information)</li>
              <li>All drives you have recorded (route, distance, duration, XP)</li>
              <li>Your challenge history and achievements</li>
              <li>Your club memberships</li>
              <li>Content you have posted or shared</li>
              <li>Account activity and settings history</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-bold text-text mb-3">How to request your data</h2>
            <p className="text-sm sm:text-base mb-4">
              Send an email to our privacy team with the subject line{" "}
              <strong className="text-text">Data Access Request</strong>. Please
              include the email address associated with your Horizn account so
              we can verify your identity before sending any data.
            </p>
            <div className="p-4 rounded-xl border border-white/[0.08] bg-white/[0.03]">
              <p className="text-sm font-semibold text-text mb-1">Privacy team</p>
              <a
                href="mailto:privacy@horizn.app?subject=Data%20Access%20Request"
                className="text-accent hover:underline text-sm"
              >
                privacy@horizn.app
              </a>
              <p className="text-xs text-text-muted mt-2">
                Include the email address associated with your account.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-lg font-bold text-text mb-3">Timeframe</h2>
            <p className="text-sm sm:text-base">
              We will respond to your request within{" "}
              <strong className="text-text">30 days</strong>. Your data will be
              provided in a structured, machine-readable format (JSON). We may
              ask for additional verification before releasing your data.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-text mb-3">Your rights</h2>
            <p className="text-sm sm:text-base">
              Under UK GDPR you have the right to access the personal data we
              hold about you (Subject Access Request) and the right to data
              portability. You also have the right to correct inaccurate data,
              restrict processing, and object to processing. See our{" "}
              <Link href="/privacy" className="text-accent hover:underline">
                Privacy Policy
              </Link>{" "}
              for the full list of your rights, or contact the UK Information
              Commissioner's Office at{" "}
              <a
                href="https://ico.org.uk"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:underline"
              >
                ico.org.uk
              </a>
              .
            </p>
          </section>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row gap-4">
          <a
            href="mailto:privacy@horizn.app?subject=Data%20Access%20Request"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-accent hover:bg-accent-hover text-black font-semibold px-7 py-3 text-sm transition hover:scale-[1.02]"
          >
            Request My Data
          </a>
          <Link
            href="/delete-data"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 text-text-muted hover:text-text px-7 py-3 text-sm transition"
          >
            Delete My Data Instead
          </Link>
        </div>
      </article>

      <Footer />
    </main>
  );
}
