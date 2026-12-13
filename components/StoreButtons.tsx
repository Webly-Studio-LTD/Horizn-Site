import { APP_STORE_URL, IOS_AVAILABILITY } from "@/lib/config";

const APPLE_PATH =
  "M16.365 1.43c0 1.14-.41 2.13-1.23 2.97-.99 1.02-2.18 1.62-3.5 1.51-.13-1.16.43-2.34 1.18-3.13.83-.86 2.21-1.5 3.55-1.59zm4.06 17.06c-.74 1.06-1.5 2.12-2.7 2.14-1.18.02-1.56-.7-2.91-.7-1.36 0-1.78.68-2.9.72-1.16.04-2.04-1.13-2.79-2.18-1.52-2.13-2.7-6.04-1.13-8.66.79-1.32 2.21-2.16 3.74-2.18 1.14-.02 2.21.77 2.91.77.7 0 2.01-.95 3.39-.81.58.02 2.21.23 3.26 1.78-2.93 1.6-2.45 5.95.13 7.12-.42 1.36-.99 2.69-1 4z";

/** Official-style "Download on the App Store" badge as a link. */
export function AppStoreBadge({ className = "" }: { className?: string }) {
  const sub = IOS_AVAILABILITY === "testflight" ? "Try the" : "Download on the";
  const main = IOS_AVAILABILITY === "testflight" ? "iOS Beta" : "App Store";
  return (
    <a
      href={APP_STORE_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${sub} ${main}`}
      className={`group inline-flex items-center gap-3 rounded-2xl bg-white px-5 py-2.5 text-black transition-all hover:-translate-y-0.5 hover:shadow-[0_14px_40px_-12px_rgba(255,255,255,0.35)] ${className}`}
    >
      <svg viewBox="0 0 24 24" className="h-7 w-7 fill-black" aria-hidden>
        <path d={APPLE_PATH} />
      </svg>
      <span className="text-left leading-none">
        <span className="block text-[10px] font-medium tracking-wide text-black/70">{sub}</span>
        <span className="mt-0.5 block text-lg font-semibold tracking-tight">{main}</span>
      </span>
    </a>
  );
}

/** Primary store CTA row — used in the hero, /features and /how-it-works. */
export default function StoreButtons({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-col items-center gap-3 sm:flex-row sm:justify-center ${className}`}>
      <AppStoreBadge />
    </div>
  );
}
