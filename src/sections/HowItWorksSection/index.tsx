export const HowItWorksSection = () => {
  return (
    <section className="relative mt-24 md:mt-32 px-4 md:px-6 py-20 md:py-28 bg-white">
      <div className="max-w-[1280px] mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            How It Works
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Get connected in 3 simple steps. No physical SIM card needed.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden md:block absolute top-24 left-[20%] right-[20%] h-0.5 bg-gradient-to-r from-blue-200 via-purple-200 to-green-200"></div>

          {/* Step 1 - Blue Theme */}
          <div className="relative flex flex-col items-center text-center group">
            {/* Icon Container */}
            <div className="relative mb-6">
              <div className="w-48 h-48 bg-gradient-to-br from-blue-50 to-blue-100 rounded-3xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-105 border border-blue-200">
                <div className="w-40 h-40 bg-white rounded-2xl flex items-center justify-center shadow-inner">
                  <svg className="w-20 h-20 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                  </svg>
                </div>
              </div>
              {/* Step Number Badge */}
              <div className="absolute -top-3 -right-3 w-14 h-14 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-2xl shadow-lg ring-4 ring-white">
                1
              </div>
            </div>

            {/* Content */}
            <h3 className="text-2xl font-bold text-slate-900 mb-3">Choose Your Plan</h3>
            <p className="text-slate-600 leading-relaxed max-w-xs">
              Select your destination and pick the perfect data plan for your trip
            </p>
          </div>

          {/* Step 2 - Purple Theme */}
          <div className="relative flex flex-col items-center text-center group">
            {/* Icon Container */}
            <div className="relative mb-6">
              <div className="w-48 h-48 bg-gradient-to-br from-purple-50 to-purple-100 rounded-3xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-105 border border-purple-200">
                <div className="w-40 h-40 bg-white rounded-2xl flex items-center justify-center shadow-inner">
                  <svg className="w-20 h-20 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                  </svg>
                </div>
              </div>
              {/* Step Number Badge */}
              <div className="absolute -top-3 -right-3 w-14 h-14 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold text-2xl shadow-lg ring-4 ring-white">
                2
              </div>
            </div>

            {/* Content */}
            <h3 className="text-2xl font-bold text-slate-900 mb-3">Scan QR Code</h3>
            <p className="text-slate-600 leading-relaxed max-w-xs">
              Receive your eSIM via email and scan the QR code to install instantly
            </p>
          </div>

          {/* Step 3 - Green Theme */}
          <div className="relative flex flex-col items-center text-center group">
            {/* Icon Container */}
            <div className="relative mb-6">
              <div className="w-48 h-48 bg-gradient-to-br from-green-50 to-green-100 rounded-3xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-105 border border-green-200">
                <div className="w-40 h-40 bg-white rounded-2xl flex items-center justify-center shadow-inner relative overflow-hidden">
                  <svg className="w-20 h-20 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {/* Sparkle effect */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-green-200/20 to-transparent animate-pulse"></div>
                </div>
              </div>
              {/* Step Number Badge */}
              <div className="absolute -top-3 -right-3 w-14 h-14 bg-green-600 text-white rounded-full flex items-center justify-center font-bold text-2xl shadow-lg ring-4 ring-white">
                3
              </div>
              {/* Success Checkmark */}
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-10 h-10 bg-green-600 text-white rounded-full flex items-center justify-center shadow-lg">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              </div>
            </div>

            {/* Content */}
            <h3 className="text-2xl font-bold text-slate-900 mb-3">Stay Connected</h3>
            <p className="text-slate-600 leading-relaxed max-w-xs">
              Activate your eSIM when you land and enjoy instant high-speed internet
            </p>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <p className="text-slate-600 mb-6">
            Ready to get started?
          </p>
          <a
            href="/all-esim"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-brand-600 to-brand-700 hover:from-brand-700 hover:to-brand-800 text-white font-semibold rounded-xl shadow-lg shadow-brand-500/50 hover:shadow-xl hover:shadow-brand-500/60 transition-all duration-300 hover:scale-105 active:scale-95"
          >
            <span>Browse Destinations</span>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};
