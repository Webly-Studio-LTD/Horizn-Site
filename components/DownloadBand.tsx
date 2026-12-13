import { AppStoreBadge } from "./StoreButtons";
import WaitlistForm from "./WaitlistForm";

export default function DownloadBand() {
  return (
    <section
      id="waitlist"
      className="relative overflow-hidden bg-bg py-20 scroll-mt-20 sm:py-32"
      aria-label="Get Horizn"
    >
      <div className="speed-lines opacity-50" aria-hidden />
      <div
        className="absolute inset-0"
        style={{ background: "radial-gradient(ellipse 60% 45% at 50% 25%, rgba(255,107,0,0.14), transparent 70%)" }}
        aria-hidden
      />

      <div className="relative mx-auto max-w-4xl px-5 sm:px-8">
        <div className="card-grad relative overflow-hidden rounded-3xl px-6 py-12 text-center sm:px-12 sm:py-16">
          <div className="topo" aria-hidden />
          <div className="relative">
            <p className="eyebrow mb-4">Get Horizn</p>
            <h2 className="display mx-auto max-w-2xl text-[clamp(2rem,5.5vw,3.5rem)] tracking-tight">
              Your next drive
              <br />
              <span className="grad-text-accent">is waiting.</span>
            </h2>
            <p className="mx-auto mt-5 max-w-md text-base text-text-muted sm:text-lg">
              Download Horizn free on iPhone and turn today's drive into your first adventure.
            </p>

            <div className="mt-9 flex flex-col items-center gap-4">
              <AppStoreBadge className="scale-110" />
            </div>

            {/* Android capture */}
            <div className="mx-auto mt-12 max-w-xl border-t border-border pt-10">
              <p className="mb-5 text-sm font-semibold uppercase tracking-widest text-text-muted">
                On Android? Get notified at launch
              </p>
              <WaitlistForm source="download" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
