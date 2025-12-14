export const PromoBanner = () => {
  return (
    <a
      href="/redeem-free-esim/"
      className="relative text-white items-center bg-gradient-to-r from-accent-500 to-accent-600 box-border caret-transparent gap-x-14 flex flex-wrap justify-normal px-4 py-14 rounded-lg md:justify-center md:py-4 md:rounded-[20px] shadow-xl shadow-accent-200/50 hover:shadow-2xl hover:shadow-accent-300/50 transition-all"
    >
      <img
        src="https://c.animaapp.com/mj5etay1hpgcov/assets/icon-fireworks.png"
        alt="fireworks"
        className="absolute aspect-[auto_118_/_106] box-border caret-transparent max-w-full min-h-0 min-w-0 rotate-45 origin-[0px_0px] w-[118px] z-10 scale-[0.4999994476176949] left-12 -top-4 md:static md:min-h-[auto] md:min-w-[auto] md:transform-none"
      />
      <p className="box-border caret-transparent flex flex-col gap-y-2">
        <strong className="relative text-base font-semibold box-border caret-transparent block leading-6 z-20 md:text-lg md:leading-7">
          For New User: Free Trial eSIM
        </strong>
        <strong className="relative text-[22px] font-semibold box-border caret-transparent block leading-[31px] z-20 md:text-2xl md:leading-[33px]">
          Redeem free 500MB for your next trip
        </strong>
      </p>
      <img
        src="https://c.animaapp.com/mj5etay1hpgcov/assets/icon-giftbox.png"
        alt="fireworks"
        className="absolute aspect-[auto_154_/_80] box-border caret-transparent max-w-full min-h-0 min-w-0 origin-[100%_100%] w-[154px] z-10 scale-75 right-0 bottom-0 md:static md:min-h-[auto] md:min-w-[auto] md:transform-none"
      />
    </a>
  );
};
