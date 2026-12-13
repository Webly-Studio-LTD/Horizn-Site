import StoreButtons from "./StoreButtons";
import PhoneFrame from "./PhoneFrame";
import Logo from "./Logo";
import { MapScreen } from "./PhoneScreens";

export default function Hero() {
  return (
    <section
      className="relative flex min-h-[100svh] w-full flex-col overflow-hidden bg-bg"
      aria-label="Horizn — Open-World Driving. In Real Life."
    >
      {/* Background — original cinematic layers, calm */}
      <div className="speed-lines" aria-hidden />
      <div className="hero-glow" aria-hidden />
      <div className="noise" aria-hidden />
      <div className="hero-vignette" aria-hidden />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col items-center px-5 pb-12 pt-28 text-center sm:px-8 sm:pt-32">
        {/* Live badge */}
        <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-accent">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
          </span>
          Now live on iOS
        </span>

        {/* Logomark */}
        <div className="mt-7">
          <Logo variant="icon" size={56} />
        </div>

        {/* Headline */}
        <h1 className="mt-5 max-w-5xl">
          <span className="display block text-[clamp(4rem,16vw,10.5rem)]">
            <span className="grad-text">HORIZN</span>
            <span className="text-accent">.</span>
          </span>
          <span className="mt-3 block text-[clamp(1.25rem,4.2vw,2.4rem)] font-bold leading-[1.05] tracking-tight sm:mt-4">
            Open-World Driving.{" "}
            <span className="grad-text-accent">In Real Life.</span>
          </span>
        </h1>

        <p className="mt-6 max-w-2xl px-1 text-base leading-relaxed text-text-muted sm:mt-7 sm:text-lg">
          Earn points for every mile. Discover new places. Compete with friends and clubs.
          Horizn turns your everyday commute into an open-world adventure.
        </p>

        <StoreButtons className="mt-9" />

        {/* Single floating device */}
        <div className="relative mt-14 w-full max-w-[300px] sm:mt-20">
          <div
            className="absolute left-1/2 top-1/2 -z-10 h-[120%] w-[120%] -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{ background: "radial-gradient(circle, rgba(255,107,0,0.2), transparent 65%)" }}
            aria-hidden
          />
          <div className="float drop-shadow-[0_40px_80px_rgba(255,107,0,0.18)]">
            <PhoneFrame>
              <MapScreen animated uid="hero" />
            </PhoneFrame>
          </div>

          <StatChip className="-left-6 top-16 sm:-left-24" label="Today" value="42.6 mi" />
          <StatChip className="-right-6 top-32 sm:-right-24" label="Earned" value="+1,280 pts" accent />
        </div>
      </div>

      {/* Scroll cue */}
      <div
        className="relative z-10 hidden justify-center pb-7 text-xs uppercase tracking-widest text-text-muted/70 sm:flex"
        aria-hidden
      >
        <span className="inline-flex flex-col items-center gap-2">
          Scroll
          <span className="h-8 w-px bg-gradient-to-b from-text-muted/60 to-transparent" />
        </span>
      </div>
    </section>
  );
}

function StatChip({
  className = "",
  label,
  value,
  accent = false,
}: {
  className?: string;
  label: string;
  value: string;
  accent?: boolean;
}) {
  return (
    <div
      className={`glass float absolute z-20 hidden items-center gap-2.5 rounded-2xl px-3.5 py-2.5 shadow-xl sm:flex ${className}`}
      style={{ animationDelay: accent ? "1.5s" : "0.6s" }}
      aria-hidden
    >
      <span
        className={`flex h-8 w-8 items-center justify-center rounded-xl text-sm ${
          accent ? "bg-accent/20 text-accent" : "bg-white/10 text-text"
        }`}
      >
        {accent ? "⚡" : "📍"}
      </span>
      <span className="text-left">
        <span className="block text-[10px] uppercase tracking-widest text-text-muted">{label}</span>
        <span className={`block text-sm font-bold ${accent ? "text-accent" : "text-text"}`}>{value}</span>
      </span>
    </div>
  );
}
