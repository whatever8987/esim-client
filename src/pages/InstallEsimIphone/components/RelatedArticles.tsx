export const RelatedArticles = () => {
  return (
    <section className="box-border caret-transparent bg-slate-50 py-12 md:py-16">
      <div className="box-border caret-transparent max-w-none w-full mx-auto px-3 md:max-w-[900px]">
        <h2 className="text-[28px] font-bold box-border caret-transparent leading-tight mb-8 md:text-[32px]">
          Related Articles
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <a href="#" className="bg-white rounded-xl p-6 shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
            <div className="flex items-center gap-3 mb-3">
              <div className="bg-blue-100 rounded-lg p-2">
                <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
              </div>
              <span className="text-xs font-medium text-sky-500 bg-sky-50 px-2 py-1 rounded">Installation</span>
            </div>
            <h3 className="text-lg font-bold mb-2">How to Install eSIM on Android</h3>
            <p className="text-sm text-slate-600">Step-by-step guide for Android devices including Samsung, Google Pixel, and more.</p>
          </a>

          <a href="#" className="bg-white rounded-xl p-6 shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
            <div className="flex items-center gap-3 mb-3">
              <div className="bg-green-100 rounded-lg p-2">
                <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <span className="text-xs font-medium text-green-500 bg-green-50 px-2 py-1 rounded">Getting Started</span>
            </div>
            <h3 className="text-lg font-bold mb-2">What is an eSIM?</h3>
            <p className="text-sm text-slate-600">Learn about eSIM technology and how it differs from traditional SIM cards.</p>
          </a>

          <a href="#" className="bg-white rounded-xl p-6 shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
            <div className="flex items-center gap-3 mb-3">
              <div className="bg-amber-100 rounded-lg p-2">
                <svg className="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <span className="text-xs font-medium text-amber-500 bg-amber-50 px-2 py-1 rounded">Troubleshooting</span>
            </div>
            <h3 className="text-lg font-bold mb-2">No Internet Connection</h3>
            <p className="text-sm text-slate-600">Solutions for common connectivity issues with your eSIM.</p>
          </a>

          <a href="#" className="bg-white rounded-xl p-6 shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
            <div className="flex items-center gap-3 mb-3">
              <div className="bg-purple-100 rounded-lg p-2">
                <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
              </div>
              <span className="text-xs font-medium text-purple-500 bg-purple-50 px-2 py-1 rounded">Compatibility</span>
            </div>
            <h3 className="text-lg font-bold mb-2">eSIM Compatible Devices</h3>
            <p className="text-sm text-slate-600">Complete list of smartphones and tablets that support eSIM.</p>
          </a>
        </div>
      </div>
    </section>
  );
};
