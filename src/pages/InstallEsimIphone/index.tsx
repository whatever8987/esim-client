import { Header } from "@/sections/Header";
import { Footer } from "@/sections/Footer";
import { ArticleHero } from "@/pages/InstallEsimIphone/components/ArticleHero";
import { InstallationSteps } from "@/pages/InstallEsimIphone/components/InstallationSteps";
import { ManualInstallation } from "@/pages/InstallEsimIphone/components/ManualInstallation";
import { TroubleshootingSection } from "@/pages/InstallEsimIphone/components/TroubleshootingSection";
import { RelatedArticles } from "@/pages/InstallEsimIphone/components/RelatedArticles";

export const InstallEsimIphonePage = () => {
  return (
    <body className="relative text-sky-950 text-base not-italic normal-nums font-medium accent-auto box-border caret-transparent block h-full tracking-[normal] leading-6 list-outside list-disc pointer-events-auto text-start indent-[0px] normal-case visible border-separate font-montserrat bg-white">
      <div className="box-border caret-transparent">
        <Header />
        <main className="box-border caret-transparent">
          <ArticleHero />
          <InstallationSteps />
          <ManualInstallation />
          <TroubleshootingSection />
          <RelatedArticles />
        </main>
        <Footer />
      </div>
    </body>
  );
};
