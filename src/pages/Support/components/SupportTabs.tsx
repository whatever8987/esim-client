export const SupportTabs = () => {
  return (
    <div className="box-border caret-transparent border-b border-slate-200 border-solid -mt-8 bg-white relative rounded-t-xl z-20 pt-4 md:mt-[-40px]">
      <div className="box-border caret-transparent max-w-none w-full mx-auto px-3 md:max-w-[1204px]">
        <div className="box-border caret-transparent flex gap-x-8 overflow-x-auto">
          <button className="text-brand-600 text-base font-semibold box-border caret-transparent leading-6 px-4 py-4 border-b-2 border-brand-600 border-solid whitespace-nowrap">
            All Articles
          </button>
          <button className="text-slate-600 text-base font-semibold box-border caret-transparent leading-6 px-4 py-4 border-b-2 border-transparent whitespace-nowrap hover:text-brand-600">
            Getting Started
          </button>
          <button className="text-slate-600 text-base font-semibold box-border caret-transparent leading-6 px-4 py-4 border-b-2 border-transparent whitespace-nowrap hover:text-brand-600">
            Installation
          </button>
          <button className="text-slate-600 text-base font-semibold box-border caret-transparent leading-6 px-4 py-4 border-b-2 border-transparent whitespace-nowrap hover:text-brand-600">
            Troubleshooting
          </button>
          <button className="text-slate-600 text-base font-semibold box-border caret-transparent leading-6 px-4 py-4 border-b-2 border-transparent whitespace-nowrap hover:text-brand-600">
            Account & Billing
          </button>
        </div>
      </div>
    </div>
  );
};
