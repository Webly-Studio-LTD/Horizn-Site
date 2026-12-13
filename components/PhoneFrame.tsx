import type { ReactNode } from "react";

interface Props {
  children?: ReactNode;
  className?: string;
}

export default function PhoneFrame({ children, className = "" }: Props) {
  return (
    <div className={`relative w-full ${className}`} style={{ aspectRatio: "320 / 660" }}>
      <svg
        viewBox="0 0 320 660"
        className="absolute inset-0 w-full h-full"
        aria-hidden
      >
        <defs>
          <linearGradient id="titanium" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#3a3a38" />
            <stop offset="50%" stopColor="#1c1c1a" />
            <stop offset="100%" stopColor="#2a2a28" />
          </linearGradient>
          <linearGradient id="bezel" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0d0d0c" />
            <stop offset="100%" stopColor="#050504" />
          </linearGradient>
        </defs>
        <rect x="2" y="2" width="316" height="656" rx="48" ry="48" fill="url(#titanium)" />
        <rect x="8" y="8" width="304" height="644" rx="44" ry="44" fill="url(#bezel)" />
        <rect x="14" y="14" width="292" height="632" rx="38" ry="38" fill="#0a0a08" />
        <rect x="0" y="140" width="3" height="42" rx="1.5" fill="#1c1c1a" />
        <rect x="0" y="200" width="3" height="64" rx="1.5" fill="#1c1c1a" />
        <rect x="0" y="270" width="3" height="64" rx="1.5" fill="#1c1c1a" />
        <rect x="317" y="180" width="3" height="80" rx="1.5" fill="#1c1c1a" />
      </svg>

      <div
        className="absolute left-1/2 -translate-x-1/2 rounded-full bg-black z-20"
        style={{ top: "3.4%", width: "30%", height: "4.2%" }}
        aria-hidden
      />

      <div
        className="absolute overflow-hidden"
        style={{
          top: "2.1%",
          left: "4.4%",
          right: "4.4%",
          bottom: "2.1%",
          borderRadius: "11.5%/5.7%",
          background: "#0a0a08",
        }}
      >
        {children}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(180deg, rgba(255,255,255,0.07) 0%, rgba(255,255,255,0) 35%)",
          }}
          aria-hidden
        />
      </div>
    </div>
  );
}
