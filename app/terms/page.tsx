import Link from "next/link";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Terms of Service — Horizn",
  description: "Horizn Terms of Service.",
  alternates: { canonical: "https://www.horizn-app.com/terms" },
  robots: { index: true, follow: true },
};

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-bg">
      <article className="max-w-3xl mx-auto px-5 sm:px-8 pt-28 pb-16 sm:pt-32">
        <h1 className="text-4xl font-extrabold tracking-tight text-text mb-2">Terms of Service</h1>
        <p className="text-text-muted mb-10">Last updated: 10 June 2026</p>

        <Section title="Acceptance">
          By creating an account or using Horizn you agree to these Terms. If you don't agree,
          don't use the app.
        </Section>

        <Section title="Eligibility">
          You must be old enough to hold a driving licence in your country, or at least 16,
          whichever is higher.
        </Section>

        <Section title="User-generated content">
          You're solely responsible for the content you post — photos, posts, comments, cruise
          details, and profile info. You grant Horizn a non-exclusive, worldwide, royalty-free
          licence to host and display your content within the app so the service can function.
        </Section>

        <Section title="Zero tolerance for objectionable content and abusive users">
          Horizn has zero tolerance for objectionable content or abusive users. Content or
          accounts found in violation may be removed or terminated without notice.
        </Section>

        <Section title="Prohibited content and conduct">
          You must not post or engage in: harassment, bullying, or threats; doxxing or sharing
          others' private information; hate speech or discrimination; sexual or pornographic
          content; violent or illegal content; impersonation of another person or brand; spam;
          or malware or links intended to harm.
        </Section>

        <Section title="Reporting and blocking">
          Every user can report content or block another user at any time from within the app.
          Reports go to our moderation team, which reviews them and acts — removing content or
          suspending accounts — within 24 hours where practicable.
        </Section>

        <Section title="Moderation rights">
          Horizn may remove content, and suspend or terminate accounts, at its discretion to
          keep the community safe.
        </Section>

        <Section title="Account termination">
          You can delete your account at any time from Settings → Delete Account. We may suspend
          or terminate accounts that violate these Terms.
        </Section>

        <Section title="Driving safety">
          Horizn is a social and route-planning app, not a substitute for safe driving. Never
          interact with the app while driving. Always obey traffic laws and local regulations.
          You are responsible for your own conduct on the road.
        </Section>

        <Section title="Privacy">
          Your use of Horizn is also governed by our{" "}
          <Link href="/privacy" className="text-accent">
            Privacy Policy
          </Link>
          .
        </Section>

        <Section title="Disclaimer and liability">
          The service is provided "as is" without warranties. To the extent permitted by law,
          Horizn is not liable for indirect or consequential damages arising from your use of it.
        </Section>

        <Section title="Changes">
          We may update these Terms. Material changes will be reflected by the "Last updated"
          date, and continued use after changes means you accept them.
        </Section>

        <Section title="Contact">
          Questions about these Terms? Email{" "}
          <a href="mailto:hello@horizn.app" className="text-accent">
            hello@horizn.app
          </a>
          .
        </Section>
      </article>

      <Footer />
    </main>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-10">
      <h2 className="text-xl font-bold text-text mb-3 tracking-tight">{title}</h2>
      <p className="text-text-muted leading-relaxed">{children}</p>
    </section>
  );
}
