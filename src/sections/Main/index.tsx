import { DestinationSection } from "@/sections/DestinationSection";
import { FeaturesSection } from "@/sections/FeaturesSection";
import { HowItWorksSection } from "@/sections/HowItWorksSection";
import { TestimonialsSection } from "@/sections/TestimonialsSection";
import { ReferralSection } from "@/sections/ReferralSection";
import { FAQSection } from "@/sections/FAQSection";
import { AppDownloadSection } from "@/sections/AppDownloadSection";

export const Main = () => {
  return (
    <main className="box-border caret-transparent pb-12 px-4 md:pb-[100px] md:px-3 space-y-12 md:space-y-16">
      <DestinationSection />
      <FeaturesSection />
      <HowItWorksSection />
      <TestimonialsSection />
      <ReferralSection />
      <FAQSection />
      <AppDownloadSection />
    </main>
  );
};
