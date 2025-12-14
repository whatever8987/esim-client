import { FeatureCard } from "@/sections/FeaturesSection/components/FeatureCard";

export const FeaturesSection = () => {
  return (
    <section className="box-border caret-transparent mt-[120px]">
      <div className="box-border caret-transparent max-w-none w-full mx-auto px-3 md:max-w-[1204px]">
        <div className="box-border caret-transparent flex flex-wrap gap-y-8 text-center">
          <FeatureCard
            iconSrc="https://c.animaapp.com/mj5etay1hpgcov/assets/icon-1.png"
            title="Unlimited Data"
          />
          <FeatureCard
            iconSrc="https://c.animaapp.com/mj5etay1hpgcov/assets/icon-2.png"
            title="No Roaming Charges"
          />
          <FeatureCard
            iconSrc="https://c.animaapp.com/mj5etay1hpgcov/assets/icon-5.png"
            title="Keep your physical SIM"
          />
          <FeatureCard
            iconSrc="https://c.animaapp.com/mj5etay1hpgcov/assets/icon-4.png"
            title="Easy installation"
          />
        </div>
      </div>
    </section>
  );
};
