import Footer from "@/components/Footer";

export const metadata = {
  title: "Privacy Policy — Horizn",
  description:
    "How Horizn collects, uses, and protects your personal information under UK GDPR and the Data Protection Act 2018.",
  alternates: { canonical: "https://www.horizn-app.com/privacy" },
  robots: { index: true, follow: true },
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-bg">
      <article className="max-w-3xl mx-auto px-5 sm:px-8 pt-28 pb-16 sm:pt-32">
        <h1 className="text-4xl font-extrabold tracking-tight text-text mb-2">
          Privacy Policy
        </h1>
        <p className="text-text-muted mb-10">Last updated: 12 May 2026</p>

        <div className="text-text-muted leading-relaxed space-y-4 mb-12">
          <p>
            This Privacy Policy explains how Horizn (&ldquo;we&rdquo;, &ldquo;us&rdquo;,
            &ldquo;our&rdquo;) collects, uses, and protects your personal information
            when you use the Horizn mobile application (the &ldquo;App&rdquo;). Horizn
            is operated from the United Kingdom and complies with the UK General Data
            Protection Regulation (UK GDPR) and the Data Protection Act 2018.
          </p>
          <p>By using the App, you agree to the practices described in this policy.</p>
        </div>

        <Section title="1. Who we are">
          <p>
            Horizn is a real-world driving app inspired by racing games. It allows
            users to track their drives, earn XP, complete location-based challenges,
            and connect with other drivers.
          </p>
          <p className="mt-4">
            For any questions about this policy or your data, contact us at:
          </p>
          <Bullets>
            <li>
              <strong className="text-text">Email:</strong>{" "}
              <a href="mailto:privacy@horizn-app.com" className="text-accent">
                privacy@horizn-app.com
              </a>
            </li>
            <li>
              <strong className="text-text">Postal address:</strong> 73b Kentons Lane,
              Windsor, SL4 4JH, United Kingdom
            </li>
          </Bullets>
        </Section>

        <Section title="2. What information we collect">
          <Sub>2.1 Information you provide directly</Sub>
          <Bullets>
            <li>
              <strong className="text-text">Account details:</strong> email address,
              username, password (stored encrypted), display name, profile photo
            </li>
            <li>
              <strong className="text-text">Profile information:</strong> any optional
              details you add, such as your car, location region, or bio
            </li>
            <li>
              <strong className="text-text">Content you create:</strong> drives you
              record, challenges you complete, comments, friend connections, in-app
              messages
            </li>
          </Bullets>

          <Sub>2.2 Location data</Sub>
          <p>
            Horizn collects precise location data (GPS coordinates, speed, heading,
            altitude) when you use the App. This includes:
          </p>
          <Bullets>
            <li>
              <strong className="text-text">Foreground location:</strong> while you have
              the App open and are actively using it
            </li>
            <li>
              <strong className="text-text">Background location:</strong> when you have
              started a drive and the App is minimised or your phone is locked, so your
              drive continues to record. Background location collection stops
              automatically when you end a drive.
            </li>
          </Bullets>
          <p className="mt-4">
            You can revoke location permissions at any time in your device settings. The
            App will not function fully without location access.
          </p>

          <Sub>2.3 Automatically collected information</Sub>
          <Bullets>
            <li>
              <strong className="text-text">Device information:</strong> device model,
              operating system version, app version, language, time zone
            </li>
            <li>
              <strong className="text-text">Usage data:</strong> features used, screens
              viewed, session duration, in-app actions (anonymised where possible)
            </li>
            <li>
              <strong className="text-text">Diagnostic data:</strong> crash reports and
              performance data via Sentry, to help us identify and fix bugs
            </li>
          </Bullets>

          <Sub>2.4 Information from third parties</Sub>
          <p>
            If you sign in using a third-party service (such as Apple or Google), we
            receive your email address and a unique identifier from that service. We do
            not access your contacts, photos, or other personal data from those
            services.
          </p>
        </Section>

        <Section title="3. How we use your information">
          <p>We use your information to:</p>
          <Bullets>
            <li>
              Provide core App functionality (account management, drive tracking,
              challenges, XP, leaderboards)
            </li>
            <li>
              Display you on the map to friends if you have enabled location sharing
            </li>
            <li>
              Show your drives, achievements, and profile to other users according to
              your privacy settings
            </li>
            <li>
              Send service-related communications (account verification, password
              resets, important updates)
            </li>
            <li>
              Improve the App through analytics, crash reporting, and user feedback
            </li>
            <li>Detect and prevent fraud, abuse, and violations of our terms</li>
            <li>Comply with legal obligations</li>
          </Bullets>
          <p className="mt-4">
            We do <strong className="text-text">not</strong> sell your personal data. We
            do <strong className="text-text">not</strong> use your location data for
            advertising. We do <strong className="text-text">not</strong> share your
            data with advertisers.
          </p>
        </Section>

        <Section title="4. Legal basis for processing (UK GDPR)">
          <p>We process your personal data on the following legal bases:</p>
          <Bullets>
            <li>
              <strong className="text-text">Contract:</strong> to provide the
              App&apos;s core services that you have signed up for
            </li>
            <li>
              <strong className="text-text">Legitimate interests:</strong> to improve
              the App, prevent fraud, and maintain service quality
            </li>
            <li>
              <strong className="text-text">Consent:</strong> for optional features
              such as location sharing with friends and marketing communications (which
              you can withdraw at any time)
            </li>
            <li>
              <strong className="text-text">Legal obligation:</strong> where required
              to comply with applicable law
            </li>
          </Bullets>
        </Section>

        <Section title="5. Who we share your information with">
          <p>We share data only with:</p>
          <Bullets>
            <li>
              <strong className="text-text">Service providers we rely on to run the App:</strong>
              <ul className="list-disc pl-6 mt-2 space-y-1.5">
                <li>
                  <strong className="text-text">Supabase</strong> (database and
                  authentication) — stores your account data and content
                </li>
                <li>
                  <strong className="text-text">Sentry</strong> (crash and error
                  reporting) — receives diagnostic data
                </li>
                <li>
                  <strong className="text-text">Apple App Store / Google Play</strong>{" "}
                  — handles app distribution and in-app purchases (if any)
                </li>
                <li>
                  <strong className="text-text">Google Maps Platform</strong> —
                  receives location queries to display map tiles and routes
                </li>
                <li>
                  <strong className="text-text">Google Workspace</strong> — handles our
                  business email correspondence
                </li>
                <li>
                  <strong className="text-text">Hosting and infrastructure providers</strong>{" "}
                  supporting the above services
                </li>
              </ul>
            </li>
            <li>
              <strong className="text-text">Other Horizn users</strong>, only according
              to your privacy settings (e.g. friends can see your location if you
              enable sharing; your drives may be visible on community leaderboards)
            </li>
            <li>
              <strong className="text-text">Legal authorities</strong>, if required by
              law, court order, or to protect rights, safety, or property
            </li>
          </Bullets>
          <p className="mt-4">
            All service providers are bound by contracts requiring them to protect your
            data and use it only for the purposes we specify.
          </p>
        </Section>

        <Section title="6. International data transfers">
          <p>
            Some of our service providers are based outside the UK and the European
            Economic Area. When we transfer data internationally, we rely on
            appropriate safeguards such as Standard Contractual Clauses approved by the
            UK Information Commissioner&apos;s Office, or transfers to jurisdictions
            with an adequacy decision.
          </p>
        </Section>

        <Section title="7. How long we keep your data">
          <Bullets>
            <li>
              <strong className="text-text">Account data:</strong> for as long as your
              account is active, plus up to 30 days after deletion to allow recovery
            </li>
            <li>
              <strong className="text-text">Drive and activity data:</strong> for as
              long as your account is active, unless you delete individual records
            </li>
            <li>
              <strong className="text-text">Diagnostic data (Sentry):</strong> retained
              for up to 90 days
            </li>
            <li>
              <strong className="text-text">Backups:</strong> may persist for up to 30
              days after deletion before being fully purged
            </li>
          </Bullets>
          <p className="mt-4">
            If you delete your account, we delete or anonymise your personal data
            within 30 days, except where we are legally required to retain certain
            information.
          </p>
        </Section>

        <Section title="8. Your rights">
          <p>Under UK GDPR, you have the right to:</p>
          <Bullets>
            <li>
              <strong className="text-text">Access</strong> the personal data we hold
              about you
            </li>
            <li>
              <strong className="text-text">Correct</strong> inaccurate or incomplete
              data
            </li>
            <li>
              <strong className="text-text">Delete</strong> your data (&ldquo;right to
              be forgotten&rdquo;)
            </li>
            <li>
              <strong className="text-text">Restrict</strong> how we process your data
            </li>
            <li>
              <strong className="text-text">Object</strong> to processing based on
              legitimate interests
            </li>
            <li>
              <strong className="text-text">Data portability</strong> — receive your
              data in a structured, machine-readable format
            </li>
            <li>
              <strong className="text-text">Withdraw consent</strong> at any time,
              where consent is the legal basis for processing
            </li>
            <li>
              <strong className="text-text">Lodge a complaint</strong> with the UK
              Information Commissioner&apos;s Office (
              <a
                href="https://ico.org.uk"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent"
              >
                ico.org.uk
              </a>
              )
            </li>
          </Bullets>
          <p className="mt-4">
            To exercise any of these rights, email{" "}
            <a href="mailto:privacy@horizn-app.com" className="text-accent">
              privacy@horizn-app.com
            </a>
            . We will respond within one month.
          </p>
        </Section>

        <Section title="9. Security">
          <p>We protect your data through:</p>
          <Bullets>
            <li>Encrypted connections (HTTPS / TLS) for all data in transit</li>
            <li>
              Encrypted password storage (hashed, never stored in plain text)
            </li>
            <li>Access controls limiting who on our team can see user data</li>
            <li>Regular security reviews and updates</li>
          </Bullets>
          <p className="mt-4">
            No system is perfectly secure, but we take reasonable precautions to
            protect your information.
          </p>
        </Section>

        <Section title="10. Children's privacy">
          <p>
            Horizn is not intended for users under the age of 13. We do not knowingly
            collect data from children under 13. If you believe a child has provided us
            with personal data, please contact us and we will delete it.
          </p>
          <p className="mt-4">
            Users between 13 and 18 should have parental consent before using the App,
            particularly any features involving location sharing.
          </p>
        </Section>

        <Section title="11. Third-party links and services">
          <p>
            The App may contain links to third-party websites or services (for example,
            the broader Tarmac &amp; Torque ecosystem). We are not responsible for the
            privacy practices of those third parties. Please review their privacy
            policies separately.
          </p>
        </Section>

        <Section title="12. Changes to this policy">
          <p>
            We may update this Privacy Policy from time to time. When we make material
            changes, we will notify you in the App or by email before the changes take
            effect. The &ldquo;Last updated&rdquo; date at the top reflects the most
            recent revision.
          </p>
        </Section>

        <Section title="13. Contact us">
          <p>
            For any questions, complaints, or requests related to this policy or your
            personal data:
          </p>
          <Bullets>
            <li>
              <strong className="text-text">Email:</strong>{" "}
              <a href="mailto:privacy@horizn-app.com" className="text-accent">
                privacy@horizn-app.com
              </a>
            </li>
            <li>
              <strong className="text-text">Legal enquiries:</strong>{" "}
              <a href="mailto:legal@horizn-app.com" className="text-accent">
                legal@horizn-app.com
              </a>
            </li>
            <li>
              <strong className="text-text">Postal address:</strong> 73b Kentons Lane,
              Windsor, SL4 4JH, United Kingdom
            </li>
          </Bullets>
          <p className="mt-4">
            You also have the right to complain to the UK Information
            Commissioner&apos;s Office:
          </p>
          <Bullets>
            <li>
              <strong className="text-text">Website:</strong>{" "}
              <a
                href="https://ico.org.uk"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent"
              >
                ico.org.uk
              </a>
            </li>
            <li>
              <strong className="text-text">Phone:</strong> 0303 123 1113
            </li>
          </Bullets>
        </Section>
      </article>

      <Footer />
    </main>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mb-10">
      <h2 className="text-xl font-bold text-text mb-4 tracking-tight">{title}</h2>
      <div className="text-text-muted leading-relaxed">{children}</div>
    </section>
  );
}

function Sub({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="text-base font-semibold text-text mt-6 mb-3">{children}</h3>
  );
}

function Bullets({ children }: { children: React.ReactNode }) {
  return (
    <ul className="list-disc pl-6 mt-2 space-y-2">{children}</ul>
  );
}
