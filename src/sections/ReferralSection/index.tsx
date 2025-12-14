export const ReferralSection = () => {
  return (
    <section className="relative box-border caret-transparent min-h-[336px] mt-20 md:mt-[100px]">
      <img
        src="https://c.animaapp.com/mj5etay1hpgcov/assets/icon-35.svg"
        alt="Icon"
        className="absolute box-border caret-transparent hidden h-full transform-none w-full z-[-1] left-2/4 top-0 md:block md:translate-x-[-50.0%]"
      />
      <img
        src="https://c.animaapp.com/mj5etay1hpgcov/assets/icon-36.svg"
        alt="Icon"
        className="absolute box-border caret-transparent block h-full w-full z-[-1] left-0 top-0 md:hidden"
      />
      <div className="box-border caret-transparent max-w-none w-full mx-auto px-3 md:max-w-[1204px]">
        <div className="text-white box-border caret-transparent gap-x-8 flex flex-col gap-y-5 pt-20 pb-6 px-1 md:flex-row">
          <div className="box-border caret-transparent basis-[0%] grow-[2.5] pl-0 pr-8 md:pl-16 md:pr-0">
            <h2 className="text-[22px] font-semibold box-border caret-transparent leading-[30.25px] w-auto md:text-[32px] md:leading-[44px] md:w-[calc(100%_+_100px)]">
              Tell your friends about iRoamly to earn iMoney.
            </h2>
            <p className="box-border caret-transparent mt-5">
              Earn $2 in iMoney for each friend or family member who buys
              iRoamly with your referral code (their order must be over $2 for
              you to earn the $2 iMoney reward), and they’ll save $2 on their
              first purchase.
            </p>
          </div>
          <div className="box-border caret-transparent basis-[0%] grow -mt-20 pr-0 md:mt-0 md:pr-10">
            <picture className="box-border caret-transparent block w-[210px] mt-0 mx-auto md:w-full md:-mt-8">
              <img
                src="https://c.animaapp.com/mj5etay1hpgcov/assets/money.png"
                alt="money"
                className="box-border caret-transparent max-w-full w-full"
              />
            </picture>
          </div>
        </div>
      </div>
    </section>
  );
};
