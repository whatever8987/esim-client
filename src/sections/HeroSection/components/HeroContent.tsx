import { HeroImage } from "@/sections/HeroSection/components/HeroImage";
import { HeroText } from "@/sections/HeroSection/components/HeroText";

export const HeroContent = () => {
  return (
    <div className="text-white items-center box-border caret-transparent flex flex-col-reverse justify-center max-w-none gap-y-6 text-center w-full mx-auto px-3 md:items-start md:flex-row md:max-w-[1204px]">
      <HeroImage />
      <HeroText />
    </div>
  );
};
