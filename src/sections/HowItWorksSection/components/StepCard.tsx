export type StepCardProps = {
  stepNumber: string;
  imageUrl: string;
  imageAlt: string;
  title: string;
  description: string;
  showFireworks?: boolean;
  showConnector?: boolean;
  variant?: string;
};

export const StepCard = (props: StepCardProps) => {
  return (
    <div className="box-border caret-transparent flex">
      <div
        className={`box-border caret-transparent w-[300px] md:w-[326px] ${props.variant || ""}`}
      >
        <h3 className="text-xl font-semibold box-border caret-transparent leading-[27.5px] md:text-2xl md:leading-[33px]">
          {props.stepNumber}
        </h3>
        <div className="relative box-border caret-transparent mt-4">
          <div className="absolute bg-gradient-to-br from-brand-50 to-accent-50 box-border caret-transparent h-[calc(100%_+_30px)] w-full z-[-1] rounded-2xl left-0 bottom-0 border border-brand-100"></div>
          <picture className="box-border caret-transparent">
            <img
              src={props.imageUrl}
              alt={props.imageAlt}
              className="aspect-[auto_160_/_200] box-border caret-transparent max-w-full w-40 mx-auto"
            />
          </picture>
          {props.showFireworks && (
            <picture className="box-border caret-transparent">
              <img
                src="https://c.animaapp.com/mj5etay1hpgcov/assets/fireworks.gif"
                alt="fireworks"
                className="absolute box-border caret-transparent max-w-full left-0 bottom-0"
              />
            </picture>
          )}
        </div>
        <div className="box-border caret-transparent flex flex-col w-auto ml-0 mt-5 md:w-[calc(100%_+_40px)] md:-ml-5">
          <p className="text-base font-semibold box-border caret-transparent leading-6 mb-2 md:text-lg md:leading-7">
            {props.title}
          </p>
          <p className="box-border caret-transparent">{props.description}</p>
        </div>
      </div>
      {props.showConnector && (
        <div className="relative box-border caret-transparent -translate-y-5 w-[60px] z-[-1]">
          <div className="bg-gradient-to-b from-brand-50 to-accent-50 box-border caret-transparent h-full w-full rounded-2xl"></div>
          <div className="absolute bg-white box-border caret-transparent h-[30%] w-full rounded-2xl left-0 top-0"></div>
          <div className="absolute bg-white box-border caret-transparent h-3/5 w-full rounded-2xl left-0 bottom-0"></div>
        </div>
      )}
    </div>
  );
};

