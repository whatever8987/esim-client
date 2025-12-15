import { Check } from "lucide-react";

export type PlanCardProps = {
    data: string;
    validity: string;
    price: string;
    currencySymbol?: string;
    coverage: string;
    speed?: string;
    onBuy?: () => void;
};

export const PlanCard = ({
    data,
    validity,
    price,
    currencySymbol = "$",
    coverage,
    speed = "5G/4G/LTE Speed",
    onBuy
}: PlanCardProps) => {
    return (
        <div className="bg-white shadow-[rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0.1)_0px_1px_3px_0px,rgba(0,0,0,0.06)_0px_1px_2px_0px] box-border caret-transparent flex flex-col p-5 rounded-xl border border-slate-100 h-full">
            <div className="box-border caret-transparent flex justify-between items-start mb-4">
                <div className="box-border caret-transparent">
                    <h3 className="text-xl font-semibold box-border caret-transparent leading-7 text-slate-900">
                        {data}
                    </h3>
                    <p className="text-slate-600 text-sm box-border caret-transparent leading-5 mt-1">
                        Valid for {validity}
                    </p>
                </div>
                <div className="text-right box-border caret-transparent">
                    <p className="text-2xl font-bold text-brand-600 box-border caret-transparent leading-8">
                        {currencySymbol}{price}
                    </p>
                </div>
            </div>

            <div className="box-border caret-transparent flex flex-col gap-y-3 mb-5 flex-grow">
                <div className="items-center box-border caret-transparent gap-x-2 flex">
                    <Check className="h-5 w-5 text-brand-600 opacity-70" />
                    <span className="text-sm box-border caret-transparent leading-5 text-slate-700">
                        {coverage}
                    </span>
                </div>
                <div className="items-center box-border caret-transparent gap-x-2 flex">
                    <Check className="h-5 w-5 text-brand-600 opacity-70" />
                    <span className="text-sm box-border caret-transparent leading-5 text-slate-700">
                        {speed}
                    </span>
                </div>
            </div>

            <button
                onClick={onBuy}
                className="text-white bg-brand-600 hover:bg-brand-700 transition-colors box-border caret-transparent w-full py-3 rounded-md font-medium shadow-md active:transform active:scale-95"
            >
                Buy Now
            </button>
        </div>
    );
};
