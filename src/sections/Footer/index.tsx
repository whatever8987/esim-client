import { FooterContent } from "@/sections/Footer/components/FooterContent";

export const Footer = () => {
  return (
    <footer className="relative text-slate-600 box-border caret-transparent px-2 md:px-3">
      <img
        src="https://c.animaapp.com/mj5etay1hpgcov/assets/icon-40.svg"
        alt="Icon"
        className="absolute box-border caret-transparent hidden h-full transform-none w-[calc(100%_-_24px)] left-2/4 bottom-0 md:block md:translate-x-[-50.0%]"
      />
      <img
        src="https://c.animaapp.com/mj5etay1hpgcov/assets/icon-41.svg"
        alt="Icon"
        className="absolute box-border caret-transparent block h-full w-[calc(100%_-_16px)] left-2 bottom-0 md:hidden"
      />
      <FooterContent />
    </footer>
  );
};
