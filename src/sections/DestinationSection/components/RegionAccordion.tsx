export type RegionAccordionProps = {
  regionName: string;
  regionImageUrl: string;
  regionImageAlt: string;
  items: Array<{
    title: string;
    href: string;
  }>;
};

export const RegionAccordion = (props: RegionAccordionProps) => {
  return (
    <div className="self-start bg-white shadow-[rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0.25)_0px_0px_2px_0px] box-border caret-transparent w-full rounded-lg md:w-[calc(33%_-_12px)]">
      <button className="items-center bg-transparent caret-transparent gap-x-3 flex justify-between text-center w-full px-5 py-4">
        <div className="items-center box-border caret-transparent gap-x-3 flex basis-[0%] grow">
          <div className="box-border caret-transparent">
            <div className="bg-white box-border caret-transparent overflow-hidden p-px rounded-bl rounded-br rounded-tl rounded-tr">
              <img
                src={props.regionImageUrl}
                alt={props.regionImageAlt}
                className="aspect-[auto_44_/_29] box-border caret-transparent h-[29px] max-w-full object-cover w-11 rounded-bl rounded-br rounded-tl rounded-tr"
              />
            </div>
          </div>
          <p className="font-semibold box-border caret-transparent basis-[0%] grow text-start">
            {props.regionName}
          </p>
        </div>
        <img
          src="https://c.animaapp.com/mj5etay1hpgcov/assets/icon-22.svg"
          alt="Icon"
          className="box-border caret-transparent h-5 w-5"
        />
      </button>
      <div className="box-border caret-transparent grid grid-rows-[0fr]">
        <div className="box-border caret-transparent overflow-hidden">
          <ul className="box-border caret-transparent gap-x-3 flex flex-col flex-nowrap list-none gap-y-3 pt-1 pb-5 px-5 md:gap-x-5 md:flex-row md:flex-wrap md:gap-y-5 md:pt-5">
            {props.items.map((item, index) => (
              <li
                key={index}
                className="bg-blue-50 box-border caret-transparent flex flex-col gap-y-2 w-full px-5 py-4 rounded-lg md:w-[calc(33%_-_12px)]"
              >
                <a
                  href={item.href}
                  className="items-start box-border caret-transparent gap-x-1 flex justify-between"
                >
                  <p className="font-semibold box-border caret-transparent basis-[0%] grow">
                    {item.title}
                  </p>
                  <img
                    src="https://c.animaapp.com/mj5etay1hpgcov/assets/icon-23.svg"
                    alt="Icon"
                    className="box-border caret-transparent h-5 w-5"
                  />
                </a>
                <div className="items-center box-border caret-transparent gap-x-1.5 flex">
                  <img
                    src="https://c.animaapp.com/mj5etay1hpgcov/assets/icon-24.svg"
                    alt="Icon"
                    className="text-slate-600 box-border caret-transparent h-4 w-4"
                  />
                  <button className="text-sm bg-transparent caret-transparent block leading-5 text-center underline p-0">
                    Countries
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};
