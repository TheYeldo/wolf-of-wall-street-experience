import { notFound } from "next/navigation";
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
import { getDictionary, isLocale } from "@/lib/i18n";

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dictionary = getDictionary(lang);

  return (
    <>
      <a className="skip-link" href="#main-content">{dictionary.page.skipLink}</a>
      <Preloader copy={dictionary.preloader} />
      <ScrollProgress />
      <CustomCursor />
      <Navbar locale={lang} copy={dictionary.navigation} />
      <main id="main-content">
        <HeroSection copy={dictionary.hero} ticker={dictionary.marketTicker} />
        <EditorialIntro copy={dictionary.editorial} />
        <RiseTimeline copy={dictionary.rise} />
        <StrattonSection copy={dictionary.stratton} ticker={dictionary.marketTicker} />
        <StatsSection copy={dictionary.stats} />
        <LazyMarketTerminal copy={dictionary.terminal} ticker={dictionary.marketTicker} />
        <LazyExcessGallery copy={dictionary.gallery} />
        <CharacterSection copy={dictionary.characters} />
        <MindsetSection copy={dictionary.mindset} />
        <ConsequencesSection copy={dictionary.fall} />
        <FilmInformation copy={dictionary.film} />
        <FinalSection copy={dictionary.final} />
      </main>
      <Footer copy={dictionary.footer} />
    </>
  );
}
