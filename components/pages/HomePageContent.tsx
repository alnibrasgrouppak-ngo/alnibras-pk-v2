import HeroSection from "@/app/sections/HeroSection";
import DirectAnswerBlock from "@/components/DirectAnswerBlock";
import EcosystemLoop from "@/app/sections/EcosystemLoop";
import VerticalsSection from "@/app/sections/VerticalsSection";
import PlatformsShowcase from "@/app/sections/PlatformsShowcase";
import ImpactStats from "@/app/sections/ImpactStats";
import Partners from "@/app/sections/Partners";
import Testimonial from "@/app/sections/Testimonial";
import FAQSection from "@/app/sections/FAQSection";
import CTASection from "@/app/sections/CTASection";
import ContactSection from "@/app/sections/ContactSection";

export default function HomePageContent() {
  return (
    <div className="relative w-full bg-[#050D1A] text-white overflow-x-clip">
      <HeroSection />
      <DirectAnswerBlock page="home" />
      <EcosystemLoop />
      <VerticalsSection />
      <PlatformsShowcase />
      <ImpactStats />
      <Partners />
      <Testimonial />
      <FAQSection />
      <CTASection />
      <ContactSection />
    </div>
  );
}
