export const SupportHero = () => {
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
        <h1 className="text-[28px] font-semibold box-border caret-transparent leading-[38px] md:text-[46px] md:leading-[63px]">
          How can we help you?
        </h1>
        <p className="box-border caret-transparent mt-5 max-w-[800px] mx-auto">
          Find answers to common questions or get in touch with our support team
        </p>
        <div className="relative items-center bg-white box-border caret-transparent flex h-[50px] max-w-[600px] w-full border border-slate-600 mt-8 mx-auto rounded-lg border-solid">
          <input
            type="text"
            placeholder="Search for help..."
            className="text-black text-sm bg-transparent box-border caret-transparent block leading-5 outline-transparent outline-offset-2 outline outline-2 text-start w-full pl-5 pr-20 py-[15px]"
          />
          <div className="absolute text-slate-600 items-center bg-sky-500 box-border caret-transparent flex h-full translate-y-[-50.0%] px-6 rounded-r-lg -right-px top-2/4">
            <img
              src="https://c.animaapp.com/mj5etay1hpgcov/assets/icon-15.svg"
              alt="Icon"
              className="text-white box-border caret-transparent h-6 w-6"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
