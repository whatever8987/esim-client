import { PlanCard } from "@/pages/MalaysiaEsim/components/PlanCard";

export const PlansSection = () => {
  return (
    <section className="box-border caret-transparent mt-10 md:mt-20">
      <div className="box-border caret-transparent max-w-none w-full mx-auto px-3 md:max-w-[1204px]">
        <h2 className="text-[22px] font-semibold box-border caret-transparent leading-[30.25px] text-center mb-8 md:text-[32px] md:leading-[44px]">
          Choose Your Plan
        </h2>
        
        <div className="box-border caret-transparent grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          <PlanCard
            data="1GB"
            validity="7 days"
            price="4.50"
            coverage="Coverage in Malaysia"
            speed="4G/LTE Speed"
          />
          <PlanCard
            data="3GB"
            validity="15 days"
            price="9.50"
            coverage="Coverage in Malaysia"
            speed="4G/LTE Speed"
          />
          <PlanCard
            data="5GB"
            validity="30 days"
            price="14.50"
            coverage="Coverage in Malaysia"
            speed="4G/LTE Speed"
          />
          <PlanCard
            data="10GB"
            validity="30 days"
            price="24.50"
            coverage="Coverage in Malaysia"
            speed="4G/LTE Speed"
          />
          <PlanCard
            data="20GB"
            validity="30 days"
            price="39.50"
            coverage="Coverage in Malaysia"
            speed="4G/LTE Speed"
          />
          <PlanCard
            data="Unlimited"
            validity="30 days"
            price="49.50"
            coverage="Coverage in Malaysia"
            speed="4G/LTE Speed"
          />
        </div>
      </div>
    </section>
  );
};
