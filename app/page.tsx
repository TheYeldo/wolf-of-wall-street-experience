import { CharacterSection } from "@/components/characters/CharacterSection";
import { ConsequencesSection } from "@/components/fall/ConsequencesSection";
import { FilmInformation } from "@/components/film/FilmInformation";
import { FinalSection } from "@/components/final/FinalSection";
import { Footer } from "@/components/footer/Footer";
import { LazyExcessGallery } from "@/components/gallery/LazyExcessGallery";
import { HeroSection } from "@/components/hero/HeroSection";
import { LazyMarketTerminal } from "@/components/market/LazyMarketTerminal";
import { StatsSection } from "@/components/market/StatsSection";
import { Navbar } from "@/components/navigation/Navbar";
import { EditorialIntro } from "@/components/story/EditorialIntro";
import { MindsetSection } from "@/components/story/MindsetSection";
import { RiseTimeline } from "@/components/story/RiseTimeline";
import { StrattonSection } from "@/components/story/StrattonSection";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { Preloader } from "@/components/ui/Preloader";
import { ScrollProgress } from "@/components/ui/ScrollProgress";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <Preloader />
      <ScrollProgress />
      <CustomCursor />
      <Navbar />
      <main id="main-content">
        <HeroSection />
        <EditorialIntro />
        <RiseTimeline />
        <StrattonSection />
        <StatsSection />
        <LazyMarketTerminal />
        <LazyExcessGallery />
        <CharacterSection />
        <MindsetSection />
        <ConsequencesSection />
        <FilmInformation />
        <FinalSection />
      </main>
      <Footer />
    </>
  );
}
