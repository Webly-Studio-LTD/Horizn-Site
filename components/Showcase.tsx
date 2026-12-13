"use client";

import { useEffect, useRef, useState } from "react";
import PhoneFrame from "./PhoneFrame";
import {
  MapScreen,
  ChallengesScreen,
  LeaderboardScreen,
  ClubsScreen,
} from "./PhoneScreens";

const SLIDES = [
  {
    key: "map",
    eyebrow: "Live Map",
    title: "See your crew, in real time",
    body: "Friend pins move as they drive. Watch the map fill in with every road you take and every place you uncover.",
    Screen: MapScreen,
  },
  {
    key: "challenges",
    eyebrow: "Weekly Challenges",
    title: "New goals every Monday",
    body: "Drive further, explore more, chase night runs and coastal routes. Fresh challenges drop weekly with bigger point hauls.",
    Screen: ChallengesScreen,
  },
  {
    key: "leaderboard",
    eyebrow: "Leaderboards",
    title: "Climb the ranks",
    body: "Compete with friends, your club, or the whole Horizn community. Every mile counts toward your weekly standing.",
    Screen: LeaderboardScreen,
  },
  {
    key: "clubs",
    eyebrow: "Clubs",
    title: "Build your crew",
    body: "Create or join a club, pool your points, and dominate the rankings together. The road is better with a crew.",
    Screen: ClubsScreen,
  },
];

export default function Showcase() {
  const [active, setActive] = useState(0);
  const blockRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            const idx = Number((e.target as HTMLElement).dataset.idx);
            setActive(idx);
          }
        }
      },
      { threshold: 0.6, rootMargin: "-20% 0px -30% 0px" }
    );
    blockRefs.current.forEach((el) => el && obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <section className="relative overflow-hidden bg-surface py-20 sm:py-28" aria-label="Inside the app">
      <div
        className="absolute inset-0 opacity-60"
        style={{ background: "radial-gradient(ellipse 60% 40% at 50% 40%, rgba(255,107,0,0.06), transparent 70%)" }}
        aria-hidden
      />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow mb-4">Inside the app</p>
          <h2 className="display text-[clamp(2rem,5.5vw,3.25rem)] tracking-tight">
            Built for drivers.{" "}
            <span className="text-text-muted">By drivers.</span>
          </h2>
          <p className="mt-5 text-base text-text-muted sm:text-lg">
            A whole new way to drive — see your crew, take on challenges, climb the ranks.
          </p>
        </div>

        {/* Desktop: sticky phone + scrolling copy */}
        <div className="mt-16 hidden lg:grid lg:grid-cols-2 lg:gap-16">
          <div className="relative">
            <div className="sticky top-24 mx-auto max-w-[320px]">
              <div className="relative">
                {SLIDES.map((s, i) => (
                  <div
                    key={s.key}
                    className="transition-opacity duration-500"
                    style={{
                      opacity: active === i ? 1 : 0,
                      position: i === 0 ? "relative" : "absolute",
                      inset: i === 0 ? undefined : 0,
                      pointerEvents: active === i ? "auto" : "none",
                    }}
                    aria-hidden={active !== i}
                  >
                    <PhoneFrame className="drop-shadow-[0_30px_70px_rgba(255,107,0,0.2)]">
                      <s.Screen />
                    </PhoneFrame>
                  </div>
                ))}
              </div>
              {/* progress rail */}
              <div className="mt-8 flex justify-center gap-2">
                {SLIDES.map((s, i) => (
                  <span
                    key={s.key}
                    className="h-1.5 rounded-full transition-all duration-300"
                    style={{
                      width: active === i ? 28 : 8,
                      background: active === i ? "var(--accent)" : "rgba(255,255,255,0.15)",
                    }}
                  />
                ))}
              </div>
            </div>
          </div>

          <div>
            {SLIDES.map((s, i) => (
              <div
                key={s.key}
                data-idx={i}
                ref={(el) => {
                  blockRefs.current[i] = el;
                }}
                className="flex min-h-[70vh] flex-col justify-center"
              >
                <p className="eyebrow mb-3">{s.eyebrow}</p>
                <h3 className="display text-3xl tracking-tight sm:text-4xl">{s.title}</h3>
                <p className="mt-4 max-w-md text-lg text-text-muted">{s.body}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile: swipeable carousel + captions */}
        <div className="mt-12 lg:hidden">
          <div className="snap-row" role="region" aria-label="Swipe through app screens">
            {SLIDES.map((s) => (
              <div key={s.key}>
                <PhoneFrame>
                  <s.Screen />
                </PhoneFrame>
              </div>
            ))}
          </div>
          <p className="mt-1 text-center text-xs uppercase tracking-widest text-text-muted/70">
            ← swipe →
          </p>
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {SLIDES.map((s) => (
              <div key={s.key} className="card-grad rounded-2xl p-5">
                <p className="eyebrow mb-2">{s.eyebrow}</p>
                <h3 className="text-lg font-bold text-text">{s.title}</h3>
                <p className="mt-1.5 text-sm text-text-muted">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
