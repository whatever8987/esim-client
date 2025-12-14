import { ArticleCard } from "@/pages/Support/components/ArticleCard";

export const PopularArticles = () => {
  return (
    <section className="box-border caret-transparent mt-16 md:mt-20">
      <div className="box-border caret-transparent max-w-none w-full mx-auto px-3 md:max-w-[1204px]">
        <h2 className="text-[22px] font-semibold box-border caret-transparent leading-[30.25px] mb-8 md:text-[32px] md:leading-[44px]">
          Popular Articles
        </h2>
        
        <div className="box-border caret-transparent grid grid-cols-1 gap-5 md:grid-cols-2">
          <ArticleCard
            title="How to Install Your eSIM on iPhone"
            excerpt="Complete guide to installing and activating your iRoamly eSIM on iOS devices"
            category="Installation"
            readTime="5 min read"
          />
          <ArticleCard
            title="How to Install Your eSIM on Android"
            excerpt="Step-by-step instructions for Android devices including Samsung, Google Pixel, and more"
            category="Installation"
            readTime="5 min read"
          />
          <ArticleCard
            title="What is an eSIM and How Does it Work?"
            excerpt="Learn about eSIM technology and how it differs from traditional SIM cards"
            category="Getting Started"
            readTime="3 min read"
          />
          <ArticleCard
            title="Troubleshooting: No Internet Connection"
            excerpt="Solutions for common connectivity issues with your eSIM"
            category="Troubleshooting"
            readTime="4 min read"
          />
          <ArticleCard
            title="Which Devices Support eSIM?"
            excerpt="Complete list of eSIM-compatible smartphones and tablets"
            category="Device Compatibility"
            readTime="2 min read"
          />
          <ArticleCard
            title="How to Top Up Your Data Plan"
            excerpt="Add more data to your existing eSIM plan when you need it"
            category="Account & Billing"
            readTime="3 min read"
          />
        </div>
      </div>
    </section>
  );
};
