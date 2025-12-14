export const InfoSection = () => {
  return (
    <section className="box-border caret-transparent mt-20">
      <div className="box-border caret-transparent max-w-none w-full mx-auto px-3 md:max-w-[1204px]">
        <div className="box-border caret-transparent grid grid-cols-1 gap-10 md:grid-cols-2">
          <div className="box-border caret-transparent">
            <h2 className="text-[22px] font-semibold box-border caret-transparent leading-[30.25px] mb-5 md:text-[32px] md:leading-[44px]">
              Why Choose iRoamly for Malaysia?
            </h2>
            <div className="box-border caret-transparent flex flex-col gap-y-4">
              <div className="box-border caret-transparent">
                <h3 className="text-lg font-semibold box-border caret-transparent leading-7 mb-2">
                  Instant Connectivity
                </h3>
                <p className="text-slate-600 box-border caret-transparent">
                  Get connected as soon as you land in Malaysia. No need to search for local SIM cards or deal with language barriers.
                </p>
              </div>
              <div className="box-border caret-transparent">
                <h3 className="text-lg font-semibold box-border caret-transparent leading-7 mb-2">
                  Affordable Plans
                </h3>
                <p className="text-slate-600 box-border caret-transparent">
                  Choose from a variety of data plans that fit your travel needs and budget. No hidden fees or surprise charges.
                </p>
              </div>
              <div className="box-border caret-transparent">
                <h3 className="text-lg font-semibold box-border caret-transparent leading-7 mb-2">
                  Reliable Coverage
                </h3>
                <p className="text-slate-600 box-border caret-transparent">
                  Enjoy fast 4G/LTE speeds across Malaysia with our trusted local network partners.
                </p>
              </div>
            </div>
          </div>

          <div className="box-border caret-transparent">
            <h2 className="text-[22px] font-semibold box-border caret-transparent leading-[30.25px] mb-5 md:text-[32px] md:leading-[44px]">
              How to Use Your Malaysia eSIM
            </h2>
            <div className="box-border caret-transparent flex flex-col gap-y-4">
              <div className="items-start box-border caret-transparent gap-x-3 flex">
                <div className="text-white text-sm font-semibold bg-sky-500 box-border caret-transparent flex items-center justify-center h-8 w-8 rounded-full shrink-0">
                  1
                </div>
                <div className="box-border caret-transparent">
                  <h3 className="text-base font-semibold box-border caret-transparent leading-6 mb-1">
                    Purchase Your Plan
                  </h3>
                  <p className="text-sm text-slate-600 box-border caret-transparent leading-5">
                    Select your preferred data plan and complete the purchase online.
                  </p>
                </div>
              </div>
              <div className="items-start box-border caret-transparent gap-x-3 flex">
                <div className="text-white text-sm font-semibold bg-sky-500 box-border caret-transparent flex items-center justify-center h-8 w-8 rounded-full shrink-0">
                  2
                </div>
                <div className="box-border caret-transparent">
                  <h3 className="text-base font-semibold box-border caret-transparent leading-6 mb-1">
                    Receive QR Code
                  </h3>
                  <p className="text-sm text-slate-600 box-border caret-transparent leading-5">
                    Get your eSIM QR code instantly via email after purchase.
                  </p>
                </div>
              </div>
              <div className="items-start box-border caret-transparent gap-x-3 flex">
                <div className="text-white text-sm font-semibold bg-sky-500 box-border caret-transparent flex items-center justify-center h-8 w-8 rounded-full shrink-0">
                  3
                </div>
                <div className="box-border caret-transparent">
                  <h3 className="text-base font-semibold box-border caret-transparent leading-6 mb-1">
                    Install & Activate
                  </h3>
                  <p className="text-sm text-slate-600 box-border caret-transparent leading-5">
                    Scan the QR code to install your eSIM and activate it when you arrive in Malaysia.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
