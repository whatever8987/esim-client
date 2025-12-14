export const SupportTabs = () => {
  return (
    <div className="box-border caret-transparent border-b border-slate-200 border-solid">
      <div className="box-border caret-transparent max-w-none w-full mx-auto px-3 md:max-w-[1204px]">
        <div className="box-border caret-transparent flex gap-x-8 overflow-x-auto">
          <button className="text-sky-500 text-base font-semibold box-border caret-transparent leading-6 px-4 py-4 border-b-2 border-sky-500 border-solid whitespace-nowrap">
            All Articles
          </button>
          <button className="text-slate-600 text-base font-semibold box-border caret-transparent leading-6 px-4 py-4 border-b-2 border-transparent whitespace-nowrap hover:text-sky-500">
            Getting Started
          </button>
          <button className="text-slate-600 text-base font-semibold box-border caret-transparent leading-6 px-4 py-4 border-b-2 border-transparent whitespace-nowrap hover:text-sky-500">
            Installation
          </button>
          <button className="text-slate-600 text-base font-semibold box-border caret-transparent leading-6 px-4 py-4 border-b-2 border-transparent whitespace-nowrap hover:text-sky-500">
            Troubleshooting
          </button>
          <button className="text-slate-600 text-base font-semibold box-border caret-transparent leading-6 px-4 py-4 border-b-2 border-transparent whitespace-nowrap hover:text-sky-500">
            Account & Billing
          </button>
        </div>
      </div>
    </div>
  );
};
