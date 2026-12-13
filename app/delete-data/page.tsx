import Link from "next/link";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Delete Your Data — Horizn",
  description:
    "Request deletion of your Horizn account and all associated personal data. We will process your request within 30 days.",
  alternates: { canonical: "https://www.horizn-app.com/delete-data" },
  robots: { index: true, follow: true },
};

export default function DeleteDataPage() {
  return (
    <main className="min-h-screen bg-bg flex flex-col">
      <article className="flex-1 max-w-2xl mx-auto w-full px-5 sm:px-8 pt-28 pb-16 sm:pt-32">
        <h1 className="text-4xl font-extrabold tracking-tight text-text mb-2">
          Delete Your Data
        </h1>
        <p className="text-text-muted mb-10">
          Request permanent deletion of your Horizn account and personal data.
        </p>

        <div className="space-y-8 text-text-muted leading-relaxed">
          <section>
            <h2 className="text-lg font-bold text-text mb-3">What gets deleted</h2>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
              <li>Your account and login credentials</li>
              <li>Your profile, username, and profile photo</li>
              <li>All drives you have recorded</li>
              <li>Your XP, achievements, and challenge history</li>
              <li>Your club memberships and social connections</li>
              <li>Any messages or content you have posted</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-bold text-text mb-3">What may be retained</h2>
            <p className="text-sm sm:text-base">
              We may retain certain information where required by law or for
              legitimate business purposes (such as fraud prevention), but only
              for as long as legally necessary. Anonymised, aggregated data that
              cannot identify you is not subject to deletion.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-text mb-3">How to request deletion</h2>
            <p className="text-sm sm:text-base mb-4">
              You can delete your account directly inside the app:
            </p>
            <ol className="list-decimal pl-5 space-y-2 text-sm sm:text-base mb-6">
              <li>Open Horizn and go to <strong className="text-text">Settings</strong></li>
              <li>Tap <strong className="text-text">Account</strong></li>
              <li>Tap <strong className="text-text">Delete Account</strong> and confirm</li>
            </ol>
            <p className="text-sm sm:text-base">
              If you no longer have access to the app, or prefer to submit your
              request by email, contact us at:
            </p>
            <div className="mt-4 p-4 rounded-xl border border-white/[0.08] bg-white/[0.03]">
              <p className="text-sm font-semibold text-text mb-1">Privacy team</p>
              <a
                href="mailto:privacy@horizn.app?subject=Data%20Deletion%20Request"
                className="text-accent hover:underline text-sm"
              >
                privacy@horizn.app
              </a>
              <p className="text-xs text-text-muted mt-2">
                Please include the email address associated with your account.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-lg font-bold text-text mb-3">Timeframe</h2>
            <p className="text-sm sm:text-base">
              We will process your request and permanently delete your data
              within <strong className="text-text">30 days</strong>. You will
              receive a confirmation email once deletion is complete. Backups
              may persist for up to 30 additional days before being fully purged.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-text mb-3">Your rights</h2>
            <p className="text-sm sm:text-base">
              Under UK GDPR you have the right to erasure of your personal data.
              If you have concerns about how we handle your data, you can also
              lodge a complaint with the UK Information Commissioner's Office at{" "}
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
            href="mailto:privacy@horizn.app?subject=Data%20Deletion%20Request"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-accent hover:bg-accent-hover text-black font-semibold px-7 py-3 text-sm transition hover:scale-[1.02]"
          >
            Request Deletion by Email
          </a>
          <Link
            href="/privacy"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 text-text-muted hover:text-text px-7 py-3 text-sm transition"
          >
            View Privacy Policy
          </Link>
        </div>
      </article>

      <Footer />
    </main>
  );
}
