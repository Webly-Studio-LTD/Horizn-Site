"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import PhoneFrame from "./PhoneFrame";
import { MapScreen, ChallengesScreen, LeaderboardScreen } from "./PhoneScreens";

export default function PhoneMockups() {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // each column drifts at a different rate as you scroll past
  const yLeft = useTransform(scrollYProgress, [0, 1], [90, -90]);
  const yCenter = useTransform(scrollYProgress, [0, 1], [-50, 50]);
  const yRight = useTransform(scrollYProgress, [0, 1], [90, -90]);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-surface py-16 sm:py-32"
      aria-label="App preview"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{ background: "radial-gradient(ellipse 60% 40% at 50% 50%, rgba(255,107,0,0.07), transparent 70%)" }}
        aria-hidden
      />

      <div className="relative mx-auto max-w-6xl px-5 text-center sm:px-8">
        <p className="eyebrow mb-4">The app</p>
        <h2 className="display mx-auto max-w-3xl text-[clamp(2rem,5.5vw,3.25rem)] tracking-tight">
          Built for drivers.{" "}
          <span className="text-text-muted">By drivers.</span>
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-base text-text-muted sm:text-lg">
          See your crew, take on challenges, climb the ranks — all from one beautiful app.
        </p>
      </div>

      <div className="relative mx-auto mt-12 max-w-6xl px-0 sm:mt-20 md:px-8">
        {/* Desktop parallax cluster */}
        <div className="hidden grid-cols-3 items-end gap-6 px-5 md:grid lg:gap-10">
          <motion.div style={{ y: yLeft }} className="will-change-transform">
            <div className="mx-auto max-w-[260px]" style={{ transform: "rotate(-6deg)" }}>
              <PhoneFrame>
                <MapScreen />
              </PhoneFrame>
            </div>
          </motion.div>
          <motion.div style={{ y: yCenter }} className="z-10 will-change-transform">
            <div className="mx-auto max-w-[300px]">
              <PhoneFrame className="drop-shadow-[0_30px_60px_rgba(255,107,0,0.18)]">
                <ChallengesScreen />
              </PhoneFrame>
            </div>
          </motion.div>
          <motion.div style={{ y: yRight }} className="will-change-transform">
            <div className="mx-auto max-w-[260px]" style={{ transform: "rotate(6deg)" }}>
              <PhoneFrame>
                <LeaderboardScreen />
              </PhoneFrame>
            </div>
          </motion.div>
        </div>

        {/* Mobile swipe row */}
        <div className="snap-row md:hidden" role="region" aria-label="Swipe to see app screens">
          <div>
            <PhoneFrame>
              <MapScreen />
            </PhoneFrame>
          </div>
          <div>
            <PhoneFrame>
              <ChallengesScreen />
            </PhoneFrame>
          </div>
          <div>
            <PhoneFrame>
              <LeaderboardScreen />
            </PhoneFrame>
          </div>
        </div>
        <p className="mt-2 text-center text-xs uppercase tracking-widest text-text-muted/70 md:hidden">
          ← swipe →
        </p>

        <div className="mx-auto mt-10 grid max-w-3xl grid-cols-3 gap-3 px-5 text-center sm:mt-16 sm:px-0">
          <Caption title="Live Map" sub="See your crew." />
          <Caption title="Challenges" sub="Earn every week." />
          <Caption title="Leaderboards" sub="Climb the ranks." />
        </div>
      </div>
    </section>
  );
}

function Caption({ title, sub }: { title: string; sub: string }) {
  return (
    <div>
      <div className="text-sm font-bold text-text sm:text-base">{title}</div>
      <div className="text-xs text-text-muted sm:text-sm">{sub}</div>
    </div>
  );
}
