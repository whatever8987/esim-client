export const Modal = () => {
  return (
    <div className="fixed backdrop-opacity-50 bg-black/40 box-border caret-transparent hidden h-[1000px] w-full z-50 inset-0">
      <div className="fixed items-start box-border caret-transparent flex h-[1000px] justify-center w-full z-50 overflow-auto inset-0">
        <section
          role="dialog"
          className="relative bg-white shadow-[rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0.02)_0px_0px_5px_0px,rgba(0,0,0,0.06)_0px_2px_10px_0px,rgba(0,0,0,0.3)_0px_0px_1px_0px] box-border caret-transparent flex flex-col max-w-[700px] min-w-[325px] outline-transparent outline-offset-2 outline outline-2 w-full z-50 mx-2.5 my-16 rounded-md md:mx-6"
        >
          <button
            role="button"
            aria-label="Close"
            type="button"
            className="absolute text-neutral-600 bg-transparent caret-transparent block h-6 outline-transparent outline-offset-2 outline outline-2 text-center w-6 p-0 rounded-full right-2.5 top-2.5"
          >
            <img
              src="https://c.animaapp.com/mj5etay1hpgcov/assets/icon-46.svg"
              alt="Icon"
              className="box-border caret-transparent h-6 w-6"
            />
          </button>
          <header className="text-lg font-semibold box-border caret-transparent flex h-10 justify-center leading-7 text-center pl-5 pr-9 pt-5 pb-3 md:pl-8"></header>
          <div className="box-border caret-transparent gap-x-3 flex basis-[0%] flex-col grow min-h-[204px] gap-y-3 overflow-hidden px-5 md:px-8">
            <div className="box-border caret-transparent mt-[-37px]"></div>
          </div>
        </section>
      </div>
    </div>
  );
};
