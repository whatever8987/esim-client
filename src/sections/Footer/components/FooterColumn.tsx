export type FooterColumnProps = {
  title: string;
  iconUrl: string;
  links: Array<{
    href: string;
    text: string;
  }>;
};

export const FooterColumn = (props: FooterColumnProps) => {
  return (
    <li className="box-border caret-transparent flex basis-[0%] flex-col grow border-gray-200 py-3 border-b border-solid md:py-0 md:border-b-0">
      <button
        type="button"
        className="text-white text-base font-semibold bg-transparent caret-transparent flex justify-between leading-6 text-left p-0 md:text-lg md:leading-[27px]"
      >
        {props.title}
        <img
          src={props.iconUrl}
          alt="Icon"
          className="text-base box-border caret-transparent block h-6 leading-6 w-6 md:text-lg md:hidden md:leading-[27px]"
        />
      </button>
      <div className="box-border caret-transparent grid grid-rows-[0fr] md:block">
        <ul className="text-sm box-border caret-transparent flex flex-col leading-[21px] min-h-[auto] min-w-[auto] overflow-hidden pl-0 md:min-h-0 md:min-w-0">
          {props.links.map((link, index) => (
            <li key={index} className="box-border caret-transparent mt-4">
              <a href={link.href} className="text-slate-300 hover:text-white transition-colors box-border caret-transparent">
                {link.text}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
};
