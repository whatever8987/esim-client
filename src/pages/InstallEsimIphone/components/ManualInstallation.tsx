export const ManualInstallation = () => {
  return (
    <section className="box-border caret-transparent bg-slate-50 py-12 md:py-16">
      <div className="box-border caret-transparent max-w-none w-full mx-auto px-3 md:max-w-[900px]">
        <h2 className="text-[28px] font-bold box-border caret-transparent leading-tight mb-4 md:text-[32px]">
          Alternative: Manual Installation
        </h2>
        <p className="text-slate-600 mb-8 leading-relaxed">
          If you can't scan the QR code, you can install your eSIM manually using the activation code.
        </p>

        <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-200">
          <ol className="space-y-6">
            <li className="flex gap-4">
              <span className="text-sky-500 font-bold shrink-0">1.</span>
              <div>
                <p className="text-slate-700">Go to <strong>Settings</strong> → <strong>Cellular</strong> → <strong>Add Cellular Plan</strong></p>
              </div>
            </li>
            <li className="flex gap-4">
              <span className="text-sky-500 font-bold shrink-0">2.</span>
              <div>
                <p className="text-slate-700">Tap <strong>Enter Details Manually</strong> at the bottom</p>
              </div>
            </li>
            <li className="flex gap-4">
              <span className="text-sky-500 font-bold shrink-0">3.</span>
              <div>
                <p className="text-slate-700 mb-2">Enter the following information from your email:</p>
                <ul className="space-y-2 ml-4">
                  <li className="text-sm text-slate-600">• SM-DP+ Address</li>
                  <li className="text-sm text-slate-600">• Activation Code</li>
                  <li className="text-sm text-slate-600">• Confirmation Code (if required)</li>
                </ul>
              </div>
            </li>
            <li className="flex gap-4">
              <span className="text-sky-500 font-bold shrink-0">4.</span>
              <div>
                <p className="text-slate-700">Tap <strong>Continue</strong> and follow the on-screen instructions</p>
              </div>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
};
