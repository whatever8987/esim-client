import { Header } from "@/sections/Header";
import { Footer } from "@/sections/Footer";
import { CountryHero } from "@/pages/MalaysiaEsim/components/CountryHero";
import { PlansSection } from "@/pages/MalaysiaEsim/components/PlansSection";
import { InfoSection } from "@/pages/MalaysiaEsim/components/InfoSection";
import { MalaysiaFAQSection } from "@/pages/MalaysiaEsim/components/FAQSection";

export const MalaysiaEsimPage = () => {
  return (
    <body className="relative text-sky-950 text-base not-italic normal-nums font-medium accent-auto box-border caret-transparent block h-full tracking-[normal] leading-6 list-outside list-disc pointer-events-auto text-start indent-[0px] normal-case visible border-separate font-montserrat">
      <div className="box-border caret-transparent">
        <Header />
        <main className="box-border caret-transparent pb-[60px] px-2 md:pb-[100px] md:px-3">
          <CountryHero
            countryName="Malaysia"
            flagUrl="https://c.animaapp.com/mj5etay1hpgcov/assets/malaysia.png"
            description="Stay connected throughout your Malaysian adventure with iRoamly's affordable eSIM plans. Enjoy fast 4G/LTE speeds in Kuala Lumpur, Penang, and beyond."
          />
          <PlansSection />
          <InfoSection />
          <MalaysiaFAQSection />
        </main>
        <Footer />
      </div>
    </body>
  );
};
