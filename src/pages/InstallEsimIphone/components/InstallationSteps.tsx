export const InstallationSteps = () => {
  return (
    <section className="box-border caret-transparent py-12 md:py-16">
      <div className="box-border caret-transparent max-w-none w-full mx-auto px-3 md:max-w-[900px]">
        <h2 className="text-[28px] font-bold box-border caret-transparent leading-tight mb-8 md:text-[32px]">
          Installation Steps
        </h2>

        {/* Step 1 */}
        <div className="mb-12">
          <div className="flex items-start gap-4 mb-4">
            <div className="bg-sky-500 text-white rounded-full w-10 h-10 flex items-center justify-center shrink-0 font-bold">
              1
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold mb-3">Open Settings</h3>
              <p className="text-slate-600 mb-4 leading-relaxed">
                On your iPhone, tap the <strong>Settings</strong> app from your home screen.
              </p>
              <div className="bg-slate-50 rounded-xl p-4 border border-slate-200">
                <img 
                  src="https://images.unsplash.com/photo-1592286927505-c0d6c9c24e2c?w=800&h=600&fit=crop" 
                  alt="iPhone Settings" 
                  className="w-full rounded-lg"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Step 2 */}
        <div className="mb-12">
          <div className="flex items-start gap-4 mb-4">
            <div className="bg-sky-500 text-white rounded-full w-10 h-10 flex items-center justify-center shrink-0 font-bold">
              2
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold mb-3">Navigate to Cellular/Mobile Data</h3>
              <p className="text-slate-600 mb-4 leading-relaxed">
                Scroll down and tap on <strong>Cellular</strong> (or <strong>Mobile Data</strong> depending on your region).
              </p>
              <div className="bg-slate-50 rounded-xl p-4 border border-slate-200">
                <img 
                  src="https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=800&h=600&fit=crop" 
                  alt="Cellular Settings" 
                  className="w-full rounded-lg"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Step 3 */}
        <div className="mb-12">
          <div className="flex items-start gap-4 mb-4">
            <div className="bg-sky-500 text-white rounded-full w-10 h-10 flex items-center justify-center shrink-0 font-bold">
              3
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold mb-3">Add Cellular Plan</h3>
              <p className="text-slate-600 mb-4 leading-relaxed">
                Tap on <strong>Add Cellular Plan</strong> or <strong>Add eSIM</strong>.
              </p>
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-4">
                <div className="flex gap-3">
                  <svg className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  <div>
                    <p className="text-sm text-amber-800">
                      <strong>Note:</strong> If you don't see this option, your iPhone may not support eSIM or you may need to update iOS.
                    </p>
                  </div>
                </div>
              </div>
              <div className="bg-slate-50 rounded-xl p-4 border border-slate-200">
                <img 
                  src="https://images.unsplash.com/photo-1556656793-08538906a9f8?w=800&h=600&fit=crop" 
                  alt="Add Cellular Plan" 
                  className="w-full rounded-lg"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Step 4 */}
        <div className="mb-12">
          <div className="flex items-start gap-4 mb-4">
            <div className="bg-sky-500 text-white rounded-full w-10 h-10 flex items-center justify-center shrink-0 font-bold">
              4
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold mb-3">Scan QR Code</h3>
              <p className="text-slate-600 mb-4 leading-relaxed">
                Your iPhone camera will open automatically. Position your phone to scan the QR code that was sent to your email.
              </p>
              <div className="bg-green-50 border border-green-200 rounded-xl p-4 mb-4">
                <div className="flex gap-3">
                  <svg className="w-5 h-5 text-green-600 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <div>
                    <p className="text-sm text-green-800">
                      <strong>Tip:</strong> Make sure the QR code is well-lit and in focus for quick scanning.
                    </p>
                  </div>
                </div>
              </div>
              <div className="bg-slate-50 rounded-xl p-4 border border-slate-200">
                <img 
                  src="https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&h=600&fit=crop" 
                  alt="Scan QR Code" 
                  className="w-full rounded-lg"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Step 5 */}
        <div className="mb-12">
          <div className="flex items-start gap-4 mb-4">
            <div className="bg-sky-500 text-white rounded-full w-10 h-10 flex items-center justify-center shrink-0 font-bold">
              5
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold mb-3">Activate eSIM</h3>
              <p className="text-slate-600 mb-4 leading-relaxed">
                After scanning, tap <strong>Continue</strong> to add the cellular plan. Your eSIM will be activated automatically.
              </p>
              <div className="bg-slate-50 rounded-xl p-4 border border-slate-200">
                <img 
                  src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=600&fit=crop" 
                  alt="Activate eSIM" 
                  className="w-full rounded-lg"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Step 6 */}
        <div className="mb-12">
          <div className="flex items-start gap-4 mb-4">
            <div className="bg-sky-500 text-white rounded-full w-10 h-10 flex items-center justify-center shrink-0 font-bold">
              6
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold mb-3">Label Your Plan (Optional)</h3>
              <p className="text-slate-600 mb-4 leading-relaxed">
                You can give your eSIM a custom label like "Travel" or "iRoamly" to easily identify it. Tap <strong>Continue</strong> when done.
              </p>
            </div>
          </div>
        </div>

        {/* Step 7 */}
        <div className="mb-12">
          <div className="flex items-start gap-4 mb-4">
            <div className="bg-sky-500 text-white rounded-full w-10 h-10 flex items-center justify-center shrink-0 font-bold">
              7
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold mb-3">Set Default Line</h3>
              <p className="text-slate-600 mb-4 leading-relaxed">
                Choose which line you want to use for cellular data. Select your new eSIM for data usage during your trip.
              </p>
            </div>
          </div>
        </div>

        {/* Success Message */}
        <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-2xl p-8 text-center">
          <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h3 className="text-2xl font-bold text-green-900 mb-2">Installation Complete!</h3>
          <p className="text-green-800">
            Your eSIM is now installed and ready to use. You'll be connected automatically when you arrive at your destination.
          </p>
        </div>
      </div>
    </section>
  );
};
