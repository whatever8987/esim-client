import { CategoryCard } from "@/pages/Support/components/CategoryCard";

export const CategoriesGrid = () => {
  return (
    <section className="box-border caret-transparent mt-10 md:mt-16">
      <div className="box-border caret-transparent max-w-none w-full mx-auto px-3 md:max-w-[1204px]">
        <h2 className="text-[22px] font-semibold box-border caret-transparent leading-[30.25px] mb-8 md:text-[32px] md:leading-[44px]">
          Browse by Category
        </h2>
        
        <div className="box-border caret-transparent grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          <CategoryCard
            iconUrl="https://c.animaapp.com/mj5etay1hpgcov/assets/icon-4.png"
            title="Getting Started"
            description="Learn the basics of using iRoamly eSIM"
            articleCount="12"
          />
          <CategoryCard
            iconUrl="https://c.animaapp.com/mj5etay1hpgcov/assets/icon-1.png"
            title="Installation Guide"
            description="Step-by-step instructions for installing your eSIM"
            articleCount="8"
          />
          <CategoryCard
            iconUrl="https://c.animaapp.com/mj5etay1hpgcov/assets/icon-2.png"
            title="Troubleshooting"
            description="Solutions to common issues and problems"
            articleCount="15"
          />
          <CategoryCard
            iconUrl="https://c.animaapp.com/mj5etay1hpgcov/assets/icon-5.png"
            title="Account & Billing"
            description="Manage your account and payment information"
            articleCount="10"
          />
          <CategoryCard
            iconUrl="https://c.animaapp.com/mj5etay1hpgcov/assets/icon-4.png"
            title="Device Compatibility"
            description="Check if your device supports eSIM"
            articleCount="6"
          />
          <CategoryCard
            iconUrl="https://c.animaapp.com/mj5etay1hpgcov/assets/icon-1.png"
            title="Data Plans"
            description="Information about our data plans and coverage"
            articleCount="9"
          />
        </div>
      </div>
    </section>
  );
};
