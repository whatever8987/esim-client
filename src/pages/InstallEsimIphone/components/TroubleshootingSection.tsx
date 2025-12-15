export const TroubleshootingSection = () => {
  return (
    <section className="box-border caret-transparent py-12 md:py-16">
      <div className="box-border caret-transparent max-w-none w-full mx-auto px-3 md:max-w-[900px]">
        <h2 className="text-[28px] font-bold box-border caret-transparent leading-tight mb-8 md:text-[32px]">
          Troubleshooting
        </h2>

        <div className="space-y-6">
          {/* Issue 1 */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
            <h3 className="text-lg font-bold mb-3 flex items-center gap-2">
              <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Can't find "Add Cellular Plan" option
            </h3>
            <p className="text-slate-600 text-sm mb-3">
              <strong>Solution:</strong>
            </p>
            <ul className="space-y-2 text-sm text-slate-600">
              <li>• Check if your iPhone model supports eSIM (iPhone XS/XR or newer)</li>
              <li>• Update to the latest iOS version (Settings → General → Software Update)</li>
              <li>• Restart your iPhone and try again</li>
              <li>• Contact your carrier to ensure eSIM is enabled on your account</li>
            </ul>
          </div>

          {/* Issue 2 */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
            <h3 className="text-lg font-bold mb-3 flex items-center gap-2">
              <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              QR code won't scan
            </h3>
            <p className="text-slate-600 text-sm mb-3">
              <strong>Solution:</strong>
            </p>
            <ul className="space-y-2 text-sm text-slate-600">
              <li>• Ensure good lighting and hold the phone steady</li>
              <li>• Try displaying the QR code on another device or print it</li>
              <li>• Clean your camera lens</li>
              <li>• Use the manual installation method instead</li>
            </ul>
          </div>

          {/* Issue 3 */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
            <h3 className="text-lg font-bold mb-3 flex items-center gap-2">
              <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              eSIM installed but no connection
            </h3>
            <p className="text-slate-600 text-sm mb-3">
              <strong>Solution:</strong>
            </p>
            <ul className="space-y-2 text-sm text-slate-600">
              <li>• Make sure you're in the coverage area</li>
              <li>• Enable Data Roaming (Settings → Cellular → Cellular Data Options → Data Roaming)</li>
              <li>• Turn Airplane Mode on and off</li>
              <li>• Restart your iPhone</li>
              <li>• Check if the eSIM plan is activated in Settings → Cellular</li>
            </ul>
          </div>
        </div>

        <div className="bg-sky-50 border border-sky-200 rounded-xl p-6 mt-8">
          <h3 className="font-bold text-sky-900 mb-3">Still Need Help?</h3>
          <p className="text-sm text-sky-800 mb-4">
            Our support team is available 24/7 to assist you with any installation issues.
          </p>
          <div className="flex gap-4 flex-wrap">
            <a href="/support" className="inline-flex items-center gap-2 bg-sky-500 text-white px-6 py-2 rounded-lg font-medium hover:bg-sky-600 transition-colors">
              Contact Support
            </a>
            <a href="/support" className="inline-flex items-center gap-2 bg-white text-sky-600 px-6 py-2 rounded-lg font-medium border border-sky-200 hover:bg-sky-50 transition-colors">
              View All Guides
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
