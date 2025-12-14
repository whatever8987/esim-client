export type FeatureCardProps = {
  iconSrc: string;
  title: string;
};

export const FeatureCard = (props: FeatureCardProps) => {
  return (
    <div className="items-center box-border caret-transparent flex flex-col gap-y-3 w-6/12 px-1 md:w-3/12">
      <picture className="box-border caret-transparent block">
        <img
          src={props.iconSrc}
          alt="icon"
          className="aspect-[auto_80_/_80] box-border caret-transparent h-10 max-w-full w-10 md:h-20 md:w-20"
        />
      </picture>
      <div className="text-[15px] font-semibold box-border caret-transparent leading-[22px] md:text-xl md:leading-[29px]">
        {props.title}
      </div>
    </div>
  );
};
