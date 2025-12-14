export const HeroText = () => {
  return (
    <div className="box-border caret-transparent flex basis-[0%] flex-col grow">
      <h1 className="text-[28px] font-semibold box-border caret-transparent leading-[38px] md:text-[46px] md:leading-[63px]">
        iRoamly Travel eSIM: Fast &amp; Stable Across the Globe.
      </h1>
      <p className="box-border caret-transparent mt-8 md:mt-5">
        Plans from 500MB to unlimited data, covering 150+ countries
      </p>
      <div className="relative items-center bg-white box-border caret-transparent flex h-[50px] max-w-[460px] w-full border-2 border-brand-300 mt-5 mx-auto rounded-lg border-solid md:mt-8 shadow-lg shadow-brand-200/50">
        <input
          type="text"
          className="text-black text-sm bg-transparent box-border caret-transparent block leading-5 outline-transparent outline-offset-2 outline outline-2 text-start w-full pl-5 pr-20 py-[15px]"
        />
        <div className="absolute text-slate-600 items-center bg-gradient-to-r from-brand-500 to-accent-500 box-border caret-transparent flex h-full translate-y-[-50.0%] px-6 rounded-r-lg -right-px top-2/4">
          <img
            src="https://c.animaapp.com/mj5etay1hpgcov/assets/icon-15.svg"
            alt="Icon"
            className="text-white box-border caret-transparent h-6 w-6"
          />
        </div>
        <div className="absolute box-border caret-transparent translate-y-[100.0%] w-full z-10 pt-1 left-0 bottom-0">
          <div className="bg-white box-border caret-transparent h-0 w-full overflow-auto rounded-lg">
            <div className="text-sky-950 text-sm box-border caret-transparent leading-5 text-left">
              <div className="box-border caret-transparent text-center pt-5 pb-2 px-5">
                Didn&#39;t find what you want?{" "}
                <a
                  href="/support/?q="
                  className="text-sky-500 box-border caret-transparent underline"
                >
                  Click here to try.
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="box-border caret-transparent gap-x-4 flex flex-wrap max-w-[460px] gap-y-2 w-full mt-6 mx-auto">
        <a
          href="https://apps.apple.com/app/iroamly-travel-esim/id6505045793"
          aria-label="Download Our App from the App Store"
          className="bg-gradient-to-r from-brand-500 to-brand-600 hover:from-brand-600 hover:to-brand-700 transition-all box-border caret-transparent block px-5 py-3 rounded-md shadow-lg shadow-brand-200/50"
        >
          <img
            src="https://c.animaapp.com/mj5etay1hpgcov/assets/icon-16.svg"
            alt="Icon"
            className="box-border caret-transparent h-[18px] w-[93px]"
          />
        </a>
        <a
          href="https://play.google.com/store/apps/details?id=com.iroamly.iroamlyapp&hl=en"
          aria-label="Download Our App from the Google Play"
          className="bg-gradient-to-r from-brand-500 to-brand-600 hover:from-brand-600 hover:to-brand-700 transition-all box-border caret-transparent block px-5 py-3 rounded-md shadow-lg shadow-brand-200/50"
        >
          <img
            src="https://c.animaapp.com/mj5etay1hpgcov/assets/icon-17.svg"
            alt="Icon"
            className="box-border caret-transparent h-[18px] w-[98px]"
          />
        </a>
      </div>
    </div>
  );
};
