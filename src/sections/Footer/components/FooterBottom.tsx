import { FooterLanguageSelector } from "@/sections/Footer/components/FooterLanguageSelector";

export const FooterBottom = () => {
  return (
    <div className="items-center box-border caret-transparent flex flex-col-reverse mt-8 md:flex-row md:mt-3">
      <div className="text-sm items-center box-border caret-transparent gap-x-8 flex flex-wrap leading-[21px] gap-y-3 mt-8 md:mt-0">
        <span className="box-border caret-transparent block">
          ©2025 iRoamly.com
        </span>
        <a
          href="/privacy-policy/"
          className="box-border caret-transparent block opacity-80"
        >
          Privacy &amp; Cookie Policy
        </a>
        <a
          href="/terms-conditions/"
          className="box-border caret-transparent block opacity-80"
        >
          Terms &amp; Conditions
        </a>
      </div>
      <div className="bg-zinc-200 box-border caret-transparent hidden h-[29px] min-h-0 min-w-0 w-px mx-8 md:block md:min-h-[auto] md:min-w-[auto]"></div>
      <div className="box-border caret-transparent gap-x-8 flex basis-[0%] flex-col grow justify-between gap-y-8 md:flex-row">
        <div className="box-border caret-transparent flex justify-center md:justify-start">
          <FooterLanguageSelector />
        </div>
        <div className="items-center box-border caret-transparent gap-x-5 flex flex-wrap gap-y-3">
          <span className="text-[13px] font-semibold box-border caret-transparent block leading-[19px] opacity-80">
            FOLLOW US:
          </span>
          <a
            href="https://twitter.com/iroamly"
            className="box-border caret-transparent block"
          >
            <img
              src="https://c.animaapp.com/mj5etay1hpgcov/assets/x.svg"
              alt="x"
              className="aspect-[auto_24_/_24] box-border caret-transparent max-w-full w-6"
            />
          </a>
          <a
            href="https://www.instagram.com/iroamly_esim"
            className="box-border caret-transparent block"
          >
            <img
              src="https://c.animaapp.com/mj5etay1hpgcov/assets/image.png"
              alt="image"
              className="aspect-[auto_24_/_24] box-border caret-transparent max-w-full w-6"
            />
          </a>
        </div>
      </div>
    </div>
  );
};
