import HeroSection from "../Components/website/HeroSection";
import ServicesSection from "../Components/website/ServicesSection";
import TechnologiesSection from "../Components/website/TechnologiesSection";
import StatsSection from "../Components/website/StatsSection";
import CTASection from "../Components/website/CTASection";
import HomeAboutSection from "../Components/website/HomeAboutSection";
import HomeShowcaseSection from "../Components/website/HomeShowcaseSection";
import ResponsiveShowcase from "../Components/website/ResponsiveShowcase";
import BeautifulCTASection from "../Components/website/BeautifulCTASection";
import ResearchShowcaseSection from "../Components/website/ResearchShowcaseSection";

export default function Home() {
  return (
    <main className="pt-20 w-full overflow-x-hidden">
      <HeroSection />
      <HomeAboutSection />
      <HomeShowcaseSection />
      <ServicesSection />
      <StatsSection />
      <TechnologiesSection />
      <ResponsiveShowcase />
      <BeautifulCTASection />
      <ResearchShowcaseSection />
      <CTASection />
    </main>
  );
}
