export type CountryHeroProps = {
  countryName: string;
  flagUrl: string;
  description: string;
};

export const CountryHero = (props: CountryHeroProps) => {
  return (
    <section className="relative box-border caret-transparent min-h-[400px] pt-10 md:pt-14">
      <img
        src="https://c.animaapp.com/mj5etay1hpgcov/assets/icon-11.svg"
        alt="Icon"
        className="absolute box-border caret-transparent hidden h-full transform-none w-full z-[-1] left-2/4 top-0 md:block md:translate-x-[-50.0%]"
      />
      <img
        src="https://c.animaapp.com/mj5etay1hpgcov/assets/icon-12.svg"
        alt="Icon"
        className="absolute box-border caret-transparent block h-full w-full z-[-1] left-0 top-0 md:hidden"
      />
      <div className="text-white box-border caret-transparent max-w-none w-full mx-auto px-3 text-center md:max-w-[1204px]">
        <div className="items-center box-border caret-transparent gap-x-3 flex justify-center">
          <img
            src={props.flagUrl}
            alt={`${props.countryName} flag`}
            className="box-border caret-transparent h-10 w-16 rounded-md object-cover"
          />
          <h1 className="text-[28px] font-semibold box-border caret-transparent leading-[38px] md:text-[46px] md:leading-[63px]">
            {props.countryName} eSIM
          </h1>
        </div>
        <p className="box-border caret-transparent mt-5 max-w-[800px] mx-auto">
          {props.description}
        </p>
      </div>
    </section>
  );
};
