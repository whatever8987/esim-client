export type PlanCardProps = {
  data: string;
  validity: string;
  price: string;
  coverage: string;
  speed: string;
};

export const PlanCard = (props: PlanCardProps) => {
  return (
    <div className="bg-white shadow-[rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0.1)_0px_1px_3px_0px,rgba(0,0,0,0.06)_0px_1px_2px_0px] box-border caret-transparent flex flex-col p-5 rounded-xl">
      <div className="box-border caret-transparent flex justify-between items-start mb-4">
        <div className="box-border caret-transparent">
          <h3 className="text-xl font-semibold box-border caret-transparent leading-7">
            {props.data}
          </h3>
          <p className="text-slate-600 text-sm box-border caret-transparent leading-5 mt-1">
            Valid for {props.validity}
          </p>
        </div>
        <div className="text-right box-border caret-transparent">
          <p className="text-2xl font-bold text-sky-500 box-border caret-transparent leading-8">
            ${props.price}
          </p>
        </div>
      </div>
      
      <div className="box-border caret-transparent flex flex-col gap-y-3 mb-5">
        <div className="items-center box-border caret-transparent gap-x-2 flex">
          <img
            src="https://c.animaapp.com/mj5etay1hpgcov/assets/icon-check.svg"
            alt="check"
            className="box-border caret-transparent h-5 w-5"
          />
          <span className="text-sm box-border caret-transparent leading-5">
            {props.coverage}
          </span>
        </div>
        <div className="items-center box-border caret-transparent gap-x-2 flex">
          <img
            src="https://c.animaapp.com/mj5etay1hpgcov/assets/icon-check.svg"
            alt="check"
            className="box-border caret-transparent h-5 w-5"
          />
          <span className="text-sm box-border caret-transparent leading-5">
            {props.speed}
          </span>
        </div>
      </div>

      <button className="text-white bg-sky-500 box-border caret-transparent w-full py-3 rounded-md font-medium">
        Buy Now
      </button>
    </div>
  );
};
