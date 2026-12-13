import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import HowItWorks from "@/components/HowItWorks";
import InteractiveMap from "@/components/InteractiveMap";
import DownloadBand from "@/components/DownloadBand";
import Footer from "@/components/Footer";
import StoreButtons from "@/components/StoreButtons";

export const metadata: Metadata = {
  title: "How Horizn Works — Open-World Driving in Real Life",
  description:
    "Just drive. Horizn tracks your trip, banks points and XP for every mile, helps you discover new places, and pits you against friends and clubs on the leaderboard.",
  alternates: { canonical: "https://www.horizn-app.com/how-it-works" },
};

export const dynamic = "force-static";

export default function HowItWorksPage() {
  return (
    <main className="bg-bg text-text">
      <PageHero
        eyebrow="How it works"
        title={
          <>
            Every drive is a{" "}
            <span className="grad-text-accent">game now.</span>
          </>
        }
        subtitle="No gear, no gimmicks. Open the app, drive like you always do, and watch an ordinary trip turn into something worth chasing."
      >
        <StoreButtons />
      </PageHero>

      <HowItWorks />
      <InteractiveMap />
      <DownloadBand />
      <Footer />
    </main>
  );
}
