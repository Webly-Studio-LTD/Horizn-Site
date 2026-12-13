import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Showcase from "@/components/Showcase";
import Features from "@/components/Features";
import DownloadBand from "@/components/DownloadBand";
import Footer from "@/components/Footer";
import StoreButtons from "@/components/StoreButtons";
import PhoneFrame from "@/components/PhoneFrame";
import { ProfileScreen } from "@/components/PhoneScreens";

export const metadata: Metadata = {
  title: "Features — Horizn",
  description:
    "Live map, weekly challenges, leaderboards, clubs, levels and achievements. Everything that turns your everyday drive into an open-world adventure.",
  alternates: { canonical: "https://www.horizn-app.com/features" },
};

export const dynamic = "force-static";

const PROGRESSION = [
  { title: "Bank XP every mile", desc: "Distance, discovery, and challenges all feed your level. The further you roam, the faster you climb." },
  { title: "Unlock achievements", desc: "Night drives, coastal runs, new cities — dozens of badges to chase and show off on your profile." },
  { title: "Rookie to legend", desc: "Climb 50 levels of progression. Your rank travels with you onto every leaderboard." },
];

export default function FeaturesPage() {
  return (
    <main className="bg-bg text-text">
      <PageHero
        eyebrow="Features"
        title={
          <>
            Everything that makes
            <br />
            <span className="grad-text-accent">the drive matter.</span>
          </>
        }
        subtitle="Horizn layers a living game over the real world — your map, your crew, your rivals, your progression."
      >
        <StoreButtons />
      </PageHero>

      <Showcase />

      {/* Progression deep-dive */}
      <section className="relative overflow-hidden bg-bg py-20 sm:py-28" aria-label="Levels and achievements">
        <div className="topo" aria-hidden />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
          <div className="order-2 lg:order-1">
            <p className="eyebrow mb-4">Levels &amp; Achievements</p>
            <h2 className="display text-[clamp(2rem,5vw,3rem)] tracking-tight">
              Progress that{" "}
              <span className="grad-text-accent">follows you.</span>
            </h2>
            <ul className="mt-8 space-y-6">
              {PROGRESSION.map((p) => (
                <li key={p.title} className="flex gap-4">
                  <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent ring-1 ring-accent/30">
                    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden>
                      <path d="M9 16.2 4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4z" />
                    </svg>
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-text">{p.title}</h3>
                    <p className="mt-1 text-text-muted">{p.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="order-1 mx-auto w-full max-w-[280px] lg:order-2">
            <div className="float drop-shadow-[0_30px_70px_rgba(255,107,0,0.2)]">
              <PhoneFrame>
                <ProfileScreen />
              </PhoneFrame>
            </div>
          </div>
        </div>
      </section>

      <Features />
      <DownloadBand />
      <Footer />
    </main>
  );
}
