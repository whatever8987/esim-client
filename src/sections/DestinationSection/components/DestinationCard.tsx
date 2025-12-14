export type DestinationCardProps = {
  href: string;
  imageSrc: string;
  imageAlt: string;
  countryName: string;
  hasWrapper?: boolean;
};

export const DestinationCard = (props: DestinationCardProps) => {
  const content = (
    <a
      href={props.href}
      className="relative bg-white hover:bg-gradient-to-br hover:from-brand-50 hover:to-accent-50 box-border caret-transparent gap-x-2.5 flex h-full w-full px-5 py-4 rounded-xl md:w-[260px] border border-transparent hover:border-brand-200 transition-all shadow-sm hover:shadow-md"
    >
      <div className="items-center box-border caret-transparent gap-x-2.5 flex min-w-max">
        <div className="box-border caret-transparent">
          <div className="bg-white box-border caret-transparent overflow-hidden p-px rounded-bl rounded-br rounded-tl rounded-tr">
            <img
              src={props.imageSrc}
              alt={props.imageAlt}
              className="aspect-[auto_44_/_29] box-border caret-transparent h-[29px] max-w-full object-cover w-11 rounded-bl rounded-br rounded-tl rounded-tr"
            />
          </div>
        </div>
      </div>
      <div className="box-border caret-transparent flex basis-[0%] flex-col grow justify-center gap-y-2">
        <span className="text-[15px] font-semibold box-border caret-transparent block leading-[22px] max-w-full text-ellipsis text-nowrap overflow-hidden md:text-base md:leading-6 md:max-w-[162px]">
          {props.countryName}
        </span>
      </div>
    </a>
  );

  if (props.hasWrapper === false) {
    return content;
  }

  return (
    <div className="items-start box-border caret-transparent flex min-h-[63px]">
      {content}
    </div>
  );
};
