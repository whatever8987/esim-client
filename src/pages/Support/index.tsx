import { Header } from "@/sections/Header";
import { Footer } from "@/sections/Footer";
import { SupportHero } from "@/pages/Support/components/SupportHero";
import { SupportTabs } from "@/pages/Support/components/SupportTabs";
import { CategoriesGrid } from "@/pages/Support/components/CategoriesGrid";
import { PopularArticles } from "@/pages/Support/components/PopularArticles";
import { ContactSection } from "@/pages/Support/components/ContactSection";

export const SupportPage = () => {
  return (
    <div className="relative text-slate-900 bg-white text-base font-medium font-montserrat min-h-screen flex flex-col">
      {/* Dark Header Part */}
      <div className="bg-brand-950">
        <Header />
        <div className="max-w-[1204px] mx-auto px-6 pt-32 pb-16 md:pt-40 md:pb-24">
          <SupportHero />
        </div>
      </div>

      {/* Main Content Part */}
      <main className="flex-grow pb-[60px] px-2 md:pb-[100px] md:px-3">
        <SupportTabs />
        <CategoriesGrid />
        <PopularArticles />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};
