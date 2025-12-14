export const CarouselControls = () => {
  return (
    <div className="absolute items-center box-border caret-transparent gap-x-[25px] flex -translate-x-5 -translate-y-1 z-50 right-0 bottom-0 md:-translate-x-3 md:translate-y-[-75.0%]">
      <button className="bg-white caret-transparent block opacity-20 text-center overflow-hidden p-0 rounded-full">
        <img
          src="https://c.animaapp.com/mj5etay1hpgcov/assets/icon-33.svg"
          alt="Icon"
          className="box-border caret-transparent h-7 w-7 md:h-10 md:w-10"
        />
      </button>
      <ul className="items-center box-border caret-transparent gap-x-4 flex list-none pl-0">
        <li className="bg-sky-950 box-border caret-transparent h-1.5 w-1.5 rounded-[50%]"></li>
        <li className="bg-teal-950 box-border caret-transparent h-1.5 opacity-20 w-1.5 rounded-[50%]"></li>
        <li className="bg-teal-950 box-border caret-transparent h-1.5 opacity-20 w-1.5 rounded-[50%]"></li>
      </ul>
      <button className="bg-white caret-transparent block text-center p-0">
        <img
          src="https://c.animaapp.com/mj5etay1hpgcov/assets/icon-34.svg"
          alt="Icon"
          className="box-border caret-transparent h-7 w-7 md:h-10 md:w-10"
        />
      </button>
    </div>
  );
};
