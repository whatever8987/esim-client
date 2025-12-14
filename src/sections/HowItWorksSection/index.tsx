import { StepCard } from "@/sections/HowItWorksSection/components/StepCard";

export const HowItWorksSection = () => {
  return (
    <section className="box-border caret-transparent mt-[60px] md:mt-20">
      <div className="box-border caret-transparent max-w-none w-full mx-auto px-3 md:max-w-[1204px]">
        <h2 className="text-[22px] font-semibold box-border caret-transparent leading-[30.25px] text-center md:text-[32px] md:leading-[44px]">
          How does eSIM work?
        </h2>
        <div className="box-border caret-transparent overflow-auto">
          <div className="box-border caret-transparent flex text-center w-max mt-16 mx-auto">
            <StepCard
              stepNumber="Step 1"
              imageUrl="https://c.animaapp.com/mj5etay1hpgcov/assets/step-1.png"
              imageAlt="Pick a Plan"
              title="Pick a Plan"
              description="Pick your ideal travel plan and order."
              showConnector={true}
            />
            <StepCard
              stepNumber="Step 2"
              imageUrl="https://c.animaapp.com/mj5etay1hpgcov/assets/step-2.png"
              imageAlt="Follow the installation instructions"
              title="Follow the installation instructions"
              description="Get your QR code by email and set up before your trip."
              showConnector={true}
              variant="-mt-10"
            />
            <StepCard
              stepNumber="Step 3"
              imageUrl="https://c.animaapp.com/mj5etay1hpgcov/assets/step-3.png"
              imageAlt="Activate your eSIM"
              title="Activate your eSIM"
              description="Activating eSIMs on your device is quick and simple."
              showFireworks={true}
            />
          </div>
        </div>
      </div>
    </section>
  );
};
