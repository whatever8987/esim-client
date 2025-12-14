export type FAQItemProps = {
  question: string;
  isExpanded?: boolean;
  answer?: React.ReactNode;
  onToggle?: () => void;
};

export const FAQItem = (props: FAQItemProps) => {
  return (
    <div
      aria-label={props.question}
      className={`box-border caret-transparent mb-5 rounded-xl border-b border-l border-r border-t border-solid md:mb-3 md:rounded-none md:border-t-0 md:border-x-0 ${props.isExpanded ? "border-transparent" : "border-zinc-200"}`}
    >
      <h2 className="text-[26px] font-semibold box-border caret-transparent leading-9 md:text-[32px] md:leading-[44px]">
        <button
          type="button"
          className={`static text-[26px] items-start caret-transparent gap-x-2 flex flex-row-reverse h-full leading-9 outline-transparent outline-offset-2 outline outline-2 gap-y-2 text-center w-full px-5 py-3 md:relative md:text-[32px] md:leading-[44px] md:w-[83.3333%] ${props.isExpanded ? "bg-gradient-to-r from-brand-50 to-accent-50 rounded-t-xl after:md:accent-auto after:md:bg-[radial-gradient(circle_farthest-side_at_100%_0px,rgba(0,0,0,0)_90%,rgb(224,242,254))] after:md:box-border after:md:caret-transparent after:md:text-sky-950 after:md:block after:md:text-[32px] after:md:not-italic after:md:normal-nums after:md:font-semibold after:md:h-3.5 after:md:tracking-[normal] after:md:leading-[44px] after:md:list-outside after:md:list-disc after:md:pointer-events-auto after:md:absolute after:md:text-center after:md:no-underline after:md:indent-[0px] after:md:normal-case after:md:translate-x-3.5 after:md:visible after:md:w-3.5 after:md:border-separate after:md:right-0 after:md:bottom-0 after:md:font-montserrat" : "bg-transparent rounded-xl md:rounded-b-none hover:bg-gradient-to-r hover:from-brand-50/30 hover:to-accent-50/30 transition-colors"}`}
          onClick={props.onToggle}
        >
          <div className="text-[26px] box-border caret-transparent flex basis-[0%] flex-col grow leading-9 text-start md:text-[32px] md:leading-[44px]">
            <span className="text-slate-600 box-border caret-transparent block">
              {props.question}
            </span>
          </div>
          <span
            className={`text-zinc-400 text-[26px] box-border caret-transparent block leading-9 mt-1 md:text-[32px] md:leading-[44px] ${props.isExpanded ? "-rotate-90" : ""}`}
          >
            <img
              src="https://c.animaapp.com/mj5etay1hpgcov/assets/icon-37.svg"
              alt="Icon"
              className="text-[26px] box-border caret-transparent h-4 leading-9 w-4 md:text-[32px] md:leading-[44px]"
            />
          </span>
        </button>
      </h2>
      {props.isExpanded && props.answer && (
        <section className="box-border caret-transparent">
          <div
            role="region"
            className="bg-gradient-to-r from-brand-50 to-accent-50 box-border caret-transparent pt-3 pb-2 px-5 rounded-tr-none rounded-b-xl md:rounded-tr-xl border-t border-brand-100"
          >
            <div className="text-slate-600 text-[15px] box-border caret-transparent leading-[22px] md:text-base md:leading-6">
              {props.answer}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};
