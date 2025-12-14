import { Header } from "@/sections/Header";
import { Footer } from "@/sections/Footer";
import { SupportHero } from "@/pages/Support/components/SupportHero";
import { SupportTabs } from "@/pages/Support/components/SupportTabs";
import { CategoriesGrid } from "@/pages/Support/components/CategoriesGrid";
import { PopularArticles } from "@/pages/Support/components/PopularArticles";
import { ContactSection } from "@/pages/Support/components/ContactSection";

export const SupportPage = () => {
  return (
    <body className="relative text-sky-950 text-base not-italic normal-nums font-medium accent-auto box-border caret-transparent block h-full tracking-[normal] leading-6 list-outside list-disc pointer-events-auto text-start indent-[0px] normal-case visible border-separate font-montserrat">
      <div className="box-border caret-transparent">
        <Header />
        <main className="box-border caret-transparent pb-[60px] px-2 md:pb-[100px] md:px-3">
          <SupportHero />
          <SupportTabs />
          <CategoriesGrid />
          <PopularArticles />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </body>
  );
};
