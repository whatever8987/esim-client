export const InfoSection = ({ countryName }: { countryName: string }) => {
    return (
        <section className="bg-slate-50 py-16 md:py-24 mt-20 rounded-[32px] my-10 mx-3 relative overflow-hidden">
            <div className="max-w-[1204px] mx-auto px-6 relative z-10">
                <h2 className="text-3xl md:text-4xl font-bold text-center text-slate-900 mb-12">
                    Why Choose Universal eSIM for {countryName}?
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                    <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
                        <div className="w-12 h-12 bg-brand-100 rounded-full flex items-center justify-center mb-6 text-brand-600">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                        </div>
                        <h3 className="text-xl font-bold mb-3 text-slate-900">Instant Activation</h3>
                        <p className="text-slate-600">Get online immediately after arrival. No queuing at the airport for physical SIM cards.</p>
                    </div>
                    <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
                        <div className="w-12 h-12 bg-brand-100 rounded-full flex items-center justify-center mb-6 text-brand-600">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                        </div>
                        <h3 className="text-xl font-bold mb-3 text-slate-900">Best Rates</h3>
                        <p className="text-slate-600">Affordable data plans starting from just a few dollars. No hidden roaming fees.</p>
                    </div>
                    <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
                        <div className="w-12 h-12 bg-brand-100 rounded-full flex items-center justify-center mb-6 text-brand-600">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                        </div>
                        <h3 className="text-xl font-bold mb-3 text-slate-900">Global Coverage</h3>
                        <p className="text-slate-600">Reliable network coverage across {countryName} and 190+ other destinations.</p>
                    </div>
                </div>

                <div className="bg-brand-900 rounded-[32px] p-8 md:p-12 text-white text-center">
                    <h2 className="text-2xl md:text-3xl font-bold mb-6">How to use your {countryName} eSIM</h2>
                    <div className="flex flex-col md:flex-row justify-center items-start gap-8 mt-10 text-left max-w-4xl mx-auto">
                        <div className="flex-1">
                            <div className="bg-brand-600 w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg mb-4">1</div>
                            <h3 className="font-bold text-xl mb-2">Buy your eSIM</h3>
                            <p className="text-brand-100">Select your data package and complete payment securely.</p>
                        </div>
                        <div className="flex-1">
                            <div className="bg-brand-600 w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg mb-4">2</div>
                            <h3 className="font-bold text-xl mb-2">Scan QR Code</h3>
                            <p className="text-brand-100">Receive your QR code via email instantly and scan it in settings.</p>
                        </div>
                        <div className="flex-1">
                            <div className="bg-brand-600 w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg mb-4">3</div>
                            <h3 className="font-bold text-xl mb-2">Connect</h3>
                            <p className="text-brand-100">Turn on Roaming and enjoy high-speed internet in {countryName}.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
