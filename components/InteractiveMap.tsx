"use client";

import { useEffect, useRef, useState } from "react";

type Layer = "route" | "friends" | "discovered";

const FRIENDS = [
  { x: 22, y: 30, color: "#4d9eff", label: "JM", name: "James" },
  { x: 74, y: 24, color: "#34d399", label: "AK", name: "Aisha" },
  { x: 82, y: 66, color: "#f472b6", label: "SR", name: "Sara" },
  { x: 30, y: 72, color: "#fbbf24", label: "DR", name: "Diego" },
];

const PLACES = [
  { x: 40, y: 44, name: "Coastal Loop", pts: "+340" },
  { x: 58, y: 36, name: "Old Town", pts: "+180" },
  { x: 66, y: 56, name: "Ridge Pass", pts: "+520" },
  { x: 48, y: 62, name: "Harbour", pts: "+260" },
];

// A winding route across the map, expressed as an SVG path in a 100x100 box.
const ROUTE =
  "M 12 78 C 28 70, 30 52, 44 48 S 60 40, 64 30 S 78 26, 86 18";

export default function InteractiveMap() {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [layers, setLayers] = useState<Record<Layer, boolean>>({
    route: true,
    friends: true,
    discovered: true,
  });
  const [hovered, setHovered] = useState<string | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setInView(true);
            obs.disconnect();
          }
        }
      },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const toggle = (l: Layer) => setLayers((s) => ({ ...s, [l]: !s[l] }));

  return (
    <section className="relative overflow-hidden bg-bg py-20 sm:py-32" aria-label="Live map">
      <div className="grid-bg" aria-hidden />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Copy */}
          <div>
            <p className="eyebrow mb-4">Live Map</p>
            <h2 className="display text-[clamp(2rem,5.5vw,3.25rem)] tracking-tight">
              The whole world
              <br />
              <span className="grad-text-accent">is the map.</span>
            </h2>
            <p className="mt-5 max-w-md text-base text-text-muted sm:text-lg">
              Every road you drive lights up. See your crew move in real time, uncover hidden
              locations, and watch your territory grow with every trip.
            </p>

            {/* Interactive layer toggles */}
            <div className="mt-7 flex flex-wrap gap-2.5">
              <LayerToggle on={layers.route} onClick={() => toggle("route")} dot="#ff6b00">
                Your route
              </LayerToggle>
              <LayerToggle on={layers.friends} onClick={() => toggle("friends")} dot="#4d9eff">
                Friends
              </LayerToggle>
              <LayerToggle on={layers.discovered} onClick={() => toggle("discovered")} dot="#2dd4bf">
                Discoveries
              </LayerToggle>
            </div>

            <dl className="mt-8 grid max-w-sm grid-cols-3 gap-4">
              <Stat value="42.6" unit="mi" label="Today" />
              <Stat value="4" unit="" label="Friends out" />
              <Stat value="12" unit="" label="New places" />
            </dl>
          </div>

          {/* The map */}
          <div ref={ref} className="relative">
            <div className="card-grad relative aspect-square overflow-hidden rounded-3xl">
              <MapCanvas
                inView={inView}
                layers={layers}
                hovered={hovered}
                setHovered={setHovered}
              />

              {/* Floating drive card */}
              <div className="glass absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-2xl px-4 py-3">
                <div>
                  <div className="text-[10px] uppercase tracking-widest text-text-muted">
                    Current drive
                  </div>
                  <div className="text-base font-bold text-text">42.6 mi · +1,280 pts</div>
                </div>
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-accent/20 text-accent">
                  →
                </div>
              </div>
            </div>

            {/* glow */}
            <div
              className="absolute -inset-6 -z-10 rounded-[2rem] opacity-60 blur-2xl"
              style={{ background: "radial-gradient(circle, rgba(255,107,0,0.18), transparent 70%)" }}
              aria-hidden
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function MapCanvas({
  inView,
  layers,
  hovered,
  setHovered,
}: {
  inView: boolean;
  layers: Record<Layer, boolean>;
  hovered: string | null;
  setHovered: (v: string | null) => void;
}) {
  return (
    <>
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <radialGradient id="mapbg" cx="50%" cy="42%" r="75%">
            <stop offset="0%" stopColor="#15201a" />
            <stop offset="100%" stopColor="#070908" />
          </radialGradient>
        </defs>
        <rect width="100" height="100" fill="url(#mapbg)" />

        {/* terrain contour rings */}
        <g stroke="rgba(255,255,255,0.04)" fill="none" strokeWidth="0.3">
          {[10, 20, 30].map((r) => (
            <circle key={r} cx="58" cy="40" r={r} />
          ))}
          {[8, 16, 24].map((r) => (
            <circle key={`b${r}`} cx="32" cy="70" r={r} />
          ))}
        </g>

        {/* roads */}
        <g stroke="#252b25" strokeWidth="1.6" strokeLinecap="round" fill="none">
          <path d="M-5 40 Q 30 30 55 42 T 105 50" />
          <path d="M-5 70 Q 35 62 60 72 T 105 66" />
          <path d="M20 -5 Q 26 40 22 70 T 30 105" />
          <path d="M72 -5 Q 66 35 76 60 T 70 105" />
        </g>
        <g stroke="#384038" strokeWidth="0.5" strokeLinecap="round" fill="none">
          <path d="M-5 40 Q 30 30 55 42 T 105 50" />
          <path d="M-5 70 Q 35 62 60 72 T 105 66" />
          <path d="M20 -5 Q 26 40 22 70 T 30 105" />
          <path d="M72 -5 Q 66 35 76 60 T 70 105" />
        </g>

        {/* water */}
        <path d="M-5 84 Q 40 76 70 88 T 105 82 L105 105 L-5 105 Z" fill="#0a1418" opacity="0.7" />

        {/* the route */}
        {layers.route && (
          <>
            <path
              d={ROUTE}
              fill="none"
              stroke="rgba(255,107,0,0.25)"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
            <path
              id="liveRoute"
              d={ROUTE}
              fill="none"
              stroke="#ff6b00"
              strokeWidth="1.1"
              strokeLinecap="round"
              pathLength={1}
              className={inView ? "draw-route" : ""}
              style={inView ? undefined : { strokeDasharray: 1, strokeDashoffset: 1 }}
            />
            {/* GPS marker driving the route */}
            {inView && (
              <g>
                <circle r="2.6" fill="rgba(255,107,0,0.3)">
                  <animateMotion dur="6s" begin="3.6s" repeatCount="indefinite">
                    <mpath href="#liveRoute" />
                  </animateMotion>
                </circle>
                <circle r="1.3" fill="#ff6b00" stroke="#fff" strokeWidth="0.4">
                  <animateMotion dur="6s" begin="3.6s" repeatCount="indefinite">
                    <mpath href="#liveRoute" />
                  </animateMotion>
                </circle>
              </g>
            )}
          </>
        )}
      </svg>

      {/* You marker (end of route) */}
      {layers.route && (
        <Marker x={86} y={18}>
          <span className="pulse-ring absolute -inset-2 rounded-full bg-accent/30" />
          <span className="relative block h-3.5 w-3.5 rounded-full bg-accent ring-4 ring-[#0d0e0c] shadow-[0_0_14px_rgba(255,107,0,0.8)]" />
        </Marker>
      )}

      {/* Discovered places */}
      {layers.discovered &&
        PLACES.map((p, i) => (
          <Marker key={p.name} x={p.x} y={p.y}>
            <button
              type="button"
              onMouseEnter={() => setHovered(`place-${i}`)}
              onMouseLeave={() => setHovered(null)}
              className="group relative block"
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? "scale(1)" : "scale(0)",
                transition: `opacity 0.4s ${0.6 + i * 0.25}s ease, transform 0.4s ${0.6 + i * 0.25}s cubic-bezier(0.34,1.56,0.64,1)`,
              }}
              aria-label={`${p.name} ${p.pts} points`}
            >
              <span className="block h-2.5 w-2.5 rotate-45 border border-teal bg-teal/30 shadow-[0_0_10px_rgba(45,212,191,0.6)]" />
              {hovered === `place-${i}` && (
                <span className="absolute bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-black/90 px-2 py-1 text-[10px] font-semibold text-white">
                  {p.name} <span className="text-teal">{p.pts}</span>
                </span>
              )}
            </button>
          </Marker>
        ))}

      {/* Friends */}
      {layers.friends &&
        FRIENDS.map((f, i) => (
          <Marker key={f.label} x={f.x} y={f.y}>
            <button
              type="button"
              onMouseEnter={() => setHovered(`friend-${i}`)}
              onMouseLeave={() => setHovered(null)}
              className="relative block"
              style={{
                opacity: inView ? 1 : 0,
                transition: `opacity 0.5s ${0.3 + i * 0.15}s ease`,
              }}
              aria-label={f.name}
            >
              <span
                className="flex h-6 w-6 items-center justify-center rounded-full text-[9px] font-bold text-white ring-2 ring-[#0d0e0c] shadow-lg"
                style={{ background: f.color }}
              >
                {f.label}
              </span>
              <span
                className="absolute left-1/2 top-full h-1.5 w-1.5 -translate-x-1/2 rotate-45"
                style={{ background: f.color }}
              />
              {hovered === `friend-${i}` && (
                <span className="absolute bottom-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-black/90 px-2 py-1 text-[10px] font-semibold text-white">
                  {f.name} is driving
                </span>
              )}
            </button>
          </Marker>
        ))}
    </>
  );
}

function Marker({ x, y, children }: { x: number; y: number; children: React.ReactNode }) {
  return (
    <div
      className="absolute"
      style={{ left: `${x}%`, top: `${y}%`, transform: "translate(-50%, -50%)" }}
    >
      {children}
    </div>
  );
}

function LayerToggle({
  on,
  onClick,
  dot,
  children,
}: {
  on: boolean;
  onClick: () => void;
  dot: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={on}
      className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
        on
          ? "border-border-strong bg-white/[0.06] text-text"
          : "border-border bg-transparent text-text-dim"
      }`}
    >
      <span
        className="h-2 w-2 rounded-full transition-opacity"
        style={{ background: dot, opacity: on ? 1 : 0.3 }}
      />
      {children}
    </button>
  );
}

function Stat({ value, unit, label }: { value: string; unit: string; label: string }) {
  return (
    <div>
      <div className="flex items-baseline gap-0.5">
        <span className="text-2xl font-extrabold text-text">{value}</span>
        {unit && <span className="text-sm font-semibold text-accent">{unit}</span>}
      </div>
      <div className="text-xs text-text-muted">{label}</div>
    </div>
  );
}
