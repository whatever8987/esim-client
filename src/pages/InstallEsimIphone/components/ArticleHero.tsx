export const ArticleHero = () => {
  return (
    <section className="relative box-border caret-transparent bg-gradient-to-b from-sky-50 to-white pt-24 pb-12 md:pt-32 md:pb-16">
      <div className="box-border caret-transparent max-w-none w-full mx-auto px-3 md:max-w-[900px]">
        <div className="flex items-center gap-2 mb-6">
          <a href="/" className="text-sm text-slate-600 hover:text-sky-500">Home</a>
          <span className="text-slate-400">/</span>
          <a href="/support" className="text-sm text-slate-600 hover:text-sky-500">Support</a>
          <span className="text-slate-400">/</span>
          <a href="/support/setup" className="text-sm text-slate-600 hover:text-sky-500">Setup</a>
          <span className="text-slate-400">/</span>
          <span className="text-sm text-sky-500 font-medium">Install eSIM on iPhone</span>
        </div>
        
        <h1 className="text-[32px] font-bold box-border caret-transparent leading-tight mb-6 md:text-[42px]">
          How to Install eSIM on iPhone
        </h1>
        
        <div className="flex items-center gap-6 mb-6 flex-wrap">
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="text-sm text-slate-600">5 min read</span>
          </div>
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span className="text-sm text-slate-600">Last updated: Jan 15, 2025</span>
          </div>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
          <div className="flex gap-4">
            <div className="shrink-0">
              <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <h3 className="font-bold text-blue-900 mb-2">Before You Start</h3>
              <ul className="text-sm text-blue-800 space-y-1">
                <li>• Make sure your iPhone is eSIM compatible (iPhone XS/XR or newer)</li>
                <li>• Connect to a stable WiFi network</li>
                <li>• Have your eSIM QR code ready (sent via email)</li>
                <li>• Ensure your iPhone is running iOS 12.1 or later</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
