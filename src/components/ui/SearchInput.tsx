export const SearchInput = () => {
  return (
    <div className="relative items-center box-border caret-transparent flex max-w-[700px] border border-slate-600 mt-8 mx-auto rounded-lg border-solid">
      <input
        type="text"
        className="text-slate-600 bg-transparent box-border caret-transparent block outline-transparent outline-offset-2 outline outline-2 w-full pl-[19px] pr-12 py-[11px]"
      />
      <div className="absolute text-slate-600 box-border caret-transparent translate-y-[-50.0%] rounded-r-lg right-5 top-2/4">
        <img
          src="https://c.animaapp.com/mj5etay1hpgcov/assets/icon-21.svg"
          alt="Icon"
          className="box-border caret-transparent h-6 w-6"
        />
      </div>
      <div className="absolute box-border caret-transparent translate-y-[100.0%] w-full z-10 pt-1 left-0 bottom-0">
        <div className="bg-white box-border caret-transparent h-0 w-full overflow-auto rounded-lg">
          <div className="text-sm box-border caret-transparent leading-5 text-left">
            <div className="box-border caret-transparent text-center pt-5 pb-2 px-5">
              Didn&#39;t find what you want?{" "}
              <a
                href="/support/?q="
                className="text-sky-500 box-border caret-transparent underline"
              >
                Click here to try.
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
