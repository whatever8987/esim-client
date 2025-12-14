export const HeroSection = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-[1204px] mx-auto px-4 pt-10 md:pt-20">
      <div className="flex flex-col justify-center text-white">
        <h1 className="text-[28px] font-semibold leading-[38px] md:text-[46px] md:leading-[63px]">
          iRoamly Travel eSIM: Fast & Stable Across the Globe.
        </h1>
        <p className="mt-4 text-white/90 text-lg">
          Plans from 500MB to unlimited data, covering 150+ countries
        </p>

        <div className="relative mt-8">
          <div className="relative flex items-center bg-white rounded-lg shadow-lg max-w-md">
            <input
              type="text"
              placeholder="Search destination"
              className="w-full py-4 pl-4 pr-16 text-slate-800 bg-transparent outline-none rounded-lg"
            />
            <button className="absolute right-1 top-1 bottom-1 bg-gradient-to-r from-brand-500 to-accent-500 rounded-md px-4 flex items-center justify-center transition-transform hover:scale-105">
              <img
                src="https://c.animaapp.com/mj5etay1hpgcov/assets/icon-15.svg"
                alt="Search"
                className="w-6 h-6 invert brightness-0"
              />
            </button>
          </div>
          <div className="mt-3 text-sm text-white/80">
            Didn't find what you want? <a href="/support/?q=" className="underline hover:text-white">Click here to try.</a>
          </div>
        </div>

        <div className="flex flex-wrap gap-4 mt-8">
          <a
            href="https://apps.apple.com/app/iroamly-travel-esim/id6505045793"
            aria-label="Download on App Store"
            className="transition-transform hover:scale-105"
          >
            <img
              src="https://c.animaapp.com/mj5etay1hpgcov/assets/icon-16.svg"
              alt="App Store"
              className="h-[40px] w-auto"
            />
          </a>
          <a
            href="https://play.google.com/store/apps/details?id=com.iroamly.iroamlyapp&hl=en"
            aria-label="Get it on Google Play"
            className="transition-transform hover:scale-105"
          >
            <img
              src="https://c.animaapp.com/mj5etay1hpgcov/assets/icon-17.svg"
              alt="Google Play"
              className="h-[40px] w-auto"
            />
          </a>
        </div>
      </div>

      <div className="hidden md:flex items-center justify-center">
        {/* Placeholder for the hero illustration from the design */}
        <div className="relative w-full max-w-[500px] aspect-square rounded-2xl bg-white/5 border-2 border-dashed border-white/20 flex items-center justify-center">
          <span className="text-white/50">Hero Illustration Area</span>
        </div>
      </div>
    </div>
  );
};
