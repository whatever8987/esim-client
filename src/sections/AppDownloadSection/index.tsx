export const AppDownloadSection = () => {
  return (
    <section className="relative box-border caret-transparent min-h-[336px] mt-10 md:mt-32">
      <img
        src="https://c.animaapp.com/mj5etay1hpgcov/assets/icon-38.svg"
        alt="Icon"
        className="absolute box-border caret-transparent hidden h-full transform-none w-full z-[-1] left-2/4 top-0 md:block md:translate-x-[-50.0%]"
      />
      <img
        src="https://c.animaapp.com/mj5etay1hpgcov/assets/icon-39.svg"
        alt="Icon"
        className="absolute box-border caret-transparent block h-full w-full z-[-1] left-0 top-0 md:hidden"
      />
      <div className="box-border caret-transparent max-w-none w-full mx-auto px-3 md:max-w-[1204px]">
        <div className="text-white box-border caret-transparent gap-x-[120px] flex flex-col pt-[60px] pb-0 px-2 md:flex-row md:pt-20 md:pb-2.5">
          <div className="box-border caret-transparent basis-[0%] grow-[2.5] pl-0 md:pl-16">
            <h2 className="text-[22px] font-semibold box-border caret-transparent leading-[30.25px] w-auto md:text-[32px] md:leading-[44px] md:w-full">
              iRoamly Travel eSIM App
            </h2>
            <p className="box-border caret-transparent mt-5">
              Download the iRoamly App to purchase and manage eSIM, along with
              additional features useful for travel.
            </p>
            <div className="items-center box-border caret-transparent gap-x-10 flex flex-wrap justify-center gap-y-3 mt-8 md:justify-start">
              <a
                href="https://apps.apple.com/app/iroamly-travel-esim/id6505045793"
                aria-label="Download Our App from the App Store"
                className="box-border caret-transparent block"
              >
                <img
                  src="https://c.animaapp.com/mj5etay1hpgcov/assets/app-store.svg"
                  alt="Download on the App Store"
                  className="box-border caret-transparent max-w-full w-[130px] md:w-[200px]"
                />
              </a>
              <a
                href="https://play.google.com/store/apps/details?id=com.iroamly.iroamlyapp&hl=en"
                aria-label="Download Our App from the Google Play"
                className="box-border caret-transparent block"
              >
                <img
                  src="https://c.animaapp.com/mj5etay1hpgcov/assets/google-play.svg"
                  alt="Download on the Google Play"
                  className="box-border caret-transparent max-w-full w-[130px] md:w-[198px]"
                />
              </a>
            </div>
            <div className="box-border caret-transparent gap-x-2 flex mt-8">
              <p className="box-border caret-transparent">
                Additional features：
              </p>
              <div className="items-center box-border caret-transparent gap-x-3 flex basis-[0%] grow flex-wrap gap-y-3">
                <div className="relative text-brand-600 text-sm font-semibold bg-gradient-to-r from-brand-100 to-accent-100 box-border caret-transparent leading-5 px-3 py-1 rounded-[20px] border border-brand-200">
                  <picture className="box-border caret-transparent">
                    <img
                      src="https://c.animaapp.com/mj5etay1hpgcov/assets/hot.png"
                      alt="flame"
                      className="absolute aspect-[auto_20_/_20] box-border caret-transparent max-w-full translate-x-[50.0%] translate-y-[-50.0%] w-5 right-0 top-0"
                    />
                  </picture>
                  <span className="box-border caret-transparent">
                    Exchange rate calculator
                  </span>
                </div>
                <div className="relative text-sky-500 text-sm font-semibold bg-sky-500/20 box-border caret-transparent leading-5 px-3 py-1 rounded-[20px]">
                  <picture className="box-border caret-transparent">
                    <img
                      src="https://c.animaapp.com/mj5etay1hpgcov/assets/hot.png"
                      alt="flame"
                      className="absolute aspect-[auto_20_/_20] box-border caret-transparent max-w-full translate-x-[50.0%] translate-y-[-50.0%] w-5 right-0 top-0"
                    />
                  </picture>
                  <span className="box-border caret-transparent">
                    Tip calculator
                  </span>
                </div>
                <div className="relative text-sky-500 text-sm font-semibold bg-sky-500/20 box-border caret-transparent leading-5 px-3 py-1 rounded-[20px]">
                  <picture className="box-border caret-transparent">
                    <img
                      src="https://c.animaapp.com/mj5etay1hpgcov/assets/hot.png"
                      alt="flame"
                      className="absolute aspect-[auto_20_/_20] box-border caret-transparent max-w-full translate-x-[50.0%] translate-y-[-50.0%] w-5 right-0 top-0"
                    />
                  </picture>
                  <span className="box-border caret-transparent">
                    World clock
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className="box-border caret-transparent shrink-0 mt-8 md:mt-0">
            <picture className="box-border caret-transparent block max-w-full w-56 mt-0 mx-auto md:mt-[-120px] md:w-[412px]">
              <img
                src="https://c.animaapp.com/mj5etay1hpgcov/assets/app-image-1.png"
                alt="iRoamly App"
                className="box-border caret-transparent max-w-full w-full"
              />
            </picture>
          </div>
        </div>
      </div>
    </section>
  );
};
