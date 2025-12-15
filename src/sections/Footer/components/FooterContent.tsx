import { FooterBrand } from "@/sections/Footer/components/FooterBrand";
import { FooterNav } from "@/sections/Footer/components/FooterNav";

export const FooterContent = () => {
  return (
    <div className="relative box-border caret-transparent max-w-none w-full mx-auto pt-10 pb-20 px-3 md:max-w-[1204px] md:py-8">
      <div className="box-border caret-transparent gap-x-[60px] flex flex-col justify-between md:flex-row">
        <FooterBrand />
        <FooterNav />
      </div>
      <hr className="box-border caret-transparent hidden h-0 border-zinc-200 mt-10 border-b-0 border-x-0 border-solid md:block" />
      <div className="items-center box-border caret-transparent flex flex-col-reverse mt-8 md:flex-row md:mt-3">
        <div className="text-sm items-center box-border caret-transparent gap-x-8 flex flex-wrap leading-[21px] gap-y-3 mt-8 md:mt-0">
          <p className="text-white/60 text-sm mt-4">
            ©2025 roamfree.io
          </p>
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
            <button
              type="button"
              className="relative items-center bg-transparent caret-transparent gap-x-1 flex shrink-0 text-center p-0 md:gap-x-2"
            >
              <img
                src="https://c.animaapp.com/mj5etay1hpgcov/assets/icon-44.svg"
                alt="Icon"
                className="box-border caret-transparent h-6 w-6"
              />
              <span className="text-sm box-border caret-transparent block leading-[21px] md:leading-5">
                English
              </span>
              <img
                src="https://c.animaapp.com/mj5etay1hpgcov/assets/icon-45.svg"
                alt="Icon"
                className="box-border caret-transparent w-[18px] md:w-5"
              />
              <div className="absolute box-border caret-transparent hidden w-max z-50 pb-2 left-2/4 bottom-full md:left-0">
                <ul className="bg-white box-border caret-transparent flex flex-col list-none pl-0 pt-2 pb-5 rounded-[10px]">
                  <li className="box-border caret-transparent mt-3">
                    <a
                      href="/?"
                      className="text-brand-600 text-sm box-border caret-transparent block leading-[21px] text-left px-5"
                    >
                      English
                    </a>
                  </li>
                  <li className="box-border caret-transparent mt-3">
                    <a
                      href="/br/?"
                      className="text-slate-900 text-sm box-border caret-transparent block leading-[21px] text-left px-5"
                    >
                      Portuguese - Português
                    </a>
                  </li>
                  <li className="box-border caret-transparent mt-3">
                    <a
                      href="/es/?"
                      className="text-slate-900 text-sm box-border caret-transparent block leading-[21px] text-left px-5"
                    >
                      Spanish - Español
                    </a>
                  </li>
                  <li className="box-border caret-transparent mt-3">
                    <a
                      href="/de/?"
                      className="text-slate-900 text-sm box-border caret-transparent block leading-[21px] text-left px-5"
                    >
                      German - Deutsch
                    </a>
                  </li>
                  <li className="box-border caret-transparent mt-3">
                    <a
                      href="/fr/?"
                      className="text-slate-900 text-sm box-border caret-transparent block leading-[21px] text-left px-5"
                    >
                      French - Français
                    </a>
                  </li>
                  <li className="box-border caret-transparent mt-3">
                    <a
                      href="/it/?"
                      className="text-slate-900 text-sm box-border caret-transparent block leading-[21px] text-left px-5"
                    >
                      Italian - Italiano
                    </a>
                  </li>
                  <li className="box-border caret-transparent mt-3">
                    <a
                      href="/zh-tw/?"
                      className="text-slate-900 text-sm box-border caret-transparent block leading-[21px] text-left px-5"
                    >
                      Traditional Chinese - 繁體中文
                    </a>
                  </li>
                  <li className="box-border caret-transparent mt-3">
                    <a
                      href="/jp/?"
                      className="text-slate-900 text-sm box-border caret-transparent block leading-[21px] text-left px-5"
                    >
                      Japanese - 日本語
                    </a>
                  </li>
                  <li className="box-border caret-transparent mt-3">
                    <a
                      href="/kr/?"
                      className="text-slate-900 text-sm box-border caret-transparent block leading-[21px] text-left px-5"
                    >
                      Korean - 한국어
                    </a>
                  </li>
                  <li className="box-border caret-transparent mt-3">
                    <a
                      href="/nl/?"
                      className="text-slate-900 text-sm box-border caret-transparent block leading-[21px] text-left px-5"
                    >
                      Dutch- Nederlands
                    </a>
                  </li>
                  <li className="box-border caret-transparent mt-3">
                    <a
                      href="/tr/?"
                      className="text-slate-900 text-sm box-border caret-transparent block leading-[21px] text-left px-5"
                    >
                      Turkish - Türkçe
                    </a>
                  </li>
                  <li className="box-border caret-transparent mt-3">
                    <a
                      href="/id/?"
                      className="text-slate-900 text-sm box-border caret-transparent block leading-[21px] text-left px-5"
                    >
                      Indonesian - Bahasa Indonesia
                    </a>
                  </li>
                  <li className="box-border caret-transparent mt-3">
                    <a
                      href="/in/?"
                      className="text-slate-900 text-sm box-border caret-transparent block leading-[21px] text-left px-5"
                    >
                      Hindi - हिंदी
                    </a>
                  </li>
                  <li className="box-border caret-transparent mt-3">
                    <a
                      href="/pl/?"
                      className="text-slate-900 text-sm box-border caret-transparent block leading-[21px] text-left px-5"
                    >
                      Polish - Polski
                    </a>
                  </li>
                  <li className="box-border caret-transparent mt-3">
                    <a
                      href="/zh-cn/?"
                      className="text-slate-900 text-sm box-border caret-transparent block leading-[21px] text-left px-5"
                    >
                      Simplified Chinese - 简体中文
                    </a>
                  </li>
                </ul>
              </div>
            </button>
          </div>
          <div className="items-center box-border caret-transparent gap-x-5 flex flex-wrap gap-y-3">
            <span className="text-[13px] font-semibold box-border caret-transparent block leading-[19px] opacity-80">
              FOLLOW US:
            </span>
            <a
              href="https://twitter.com/universalesim"
              className="box-border caret-transparent block hover:opacity-80 transition-opacity"
            >
              <img
                src="https://c.animaapp.com/mj5etay1hpgcov/assets/x.svg"
                alt="X (Twitter)"
                className="aspect-[auto_24_/_24] box-border caret-transparent max-w-full w-6 invert"
              />
            </a>
            <a
              href="https://www.instagram.com/universalesim"
              className="box-border caret-transparent block hover:opacity-80 transition-opacity"
            >
              <img
                src="https://c.animaapp.com/mj5etay1hpgcov/assets/image.png"
                alt="Instagram"
                className="aspect-[auto_24_/_24] box-border caret-transparent max-w-full w-6 invert"
              />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}