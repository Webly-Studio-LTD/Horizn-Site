import Hero from "@/components/Hero";
import PhoneMockups from "@/components/PhoneMockups";
import HowItWorks from "@/components/HowItWorks";
import InteractiveMap from "@/components/InteractiveMap";
import Features from "@/components/Features";
import DownloadBand from "@/components/DownloadBand";
import Footer from "@/components/Footer";

export const dynamic = "force-static";

export default function HomePage() {
  return (
    <main className="bg-bg text-text">
      <Hero />
      <PhoneMockups />
      <HowItWorks />
      <InteractiveMap />
      <Features />
      <DownloadBand />
      <Footer />
    </main>
  );
}
