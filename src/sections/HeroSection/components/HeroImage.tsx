export const HeroImage = () => {
  return (
    <div className="box-border caret-transparent ml-0 mt-0 md:-ml-4 md:-mt-6">
      <div className="relative box-border caret-transparent">
        <div className="absolute box-border caret-transparent h-[calc(100%_-_68px)] translate-x-[-50.0%] w-[calc(100%_-_68px)] overflow-hidden pt-14 px-4 rounded-3xl left-2/4 top-8 md:h-[calc(100%_-_138px)] md:w-[calc(100%_-_138px)] md:top-16">
          <picture className="aspect-square box-border caret-transparent block origin-[50%_55.5%] w-full">
            <img
              src="https://c.animaapp.com/mj5etay1hpgcov/assets/home-inner.png"
              alt="inner"
              className="box-border caret-transparent max-w-full w-full"
            />
          </picture>
          <picture className="absolute box-border caret-transparent block translate-x-[-50.0%] w-6/12 left-2/4 top-[108px] md:top-[165px]">
            <img
              src="https://c.animaapp.com/mj5etay1hpgcov/assets/home-globe.png"
              alt="globe"
              className="box-border caret-transparent max-w-full"
            />
          </picture>
        </div>
        <picture className="relative box-border caret-transparent z-[2]">
          <img
            src="https://c.animaapp.com/mj5etay1hpgcov/assets/home-outer.png"
            alt="outer"
            className="box-border caret-transparent max-w-[264px] w-full md:max-w-[528px]"
          />
        </picture>
        <img
          src="https://c.animaapp.com/mj5etay1hpgcov/assets/icon-13.svg"
          alt="Icon"
          className="absolute box-border caret-transparent h-[31px] w-8 left-0 top-0 md:left-8 md:top-5"
        />
        <img
          src="https://c.animaapp.com/mj5etay1hpgcov/assets/icon-14.svg"
          alt="Icon"
          className="absolute box-border caret-transparent h-[34px] w-[34px] right-0 bottom-0 md:right-5 md:bottom-12"
        />
      </div>
    </div>
  );
};
