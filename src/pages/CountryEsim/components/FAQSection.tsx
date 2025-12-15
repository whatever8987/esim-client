export const FAQSection = ({ countryName }: { countryName: string }) => {
    return (
        <section className="mb-20 px-3 max-w-[800px] mx-auto">
            <h2 className="text-3xl font-bold text-center text-slate-900 mb-10">
                Frequently Asked Questions
            </h2>

            <div className="space-y-6">
                <details className="group bg-white rounded-2xl p-6 shadow-sm border border-slate-100 [&_summary::-webkit-details-marker]:hidden open:bg-slate-50 transition-colors">
                    <summary className="flex items-center justify-between cursor-pointer list-none font-bold text-lg text-slate-900">
                        <span>Which networks will I use in {countryName}?</span>
                        <span className="transition group-open:rotate-180">
                            <svg fill="none" height="24" shapeRendering="geometricPrecision" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
                        </span>
                    </summary>
                    <p className="text-slate-600 mt-4 group-open:animate-fadeIn">
                        Universal eSIM connects you to the best local networks in {countryName} to ensure you always have the fastest 4G/LTE/5G connection available.
                    </p>
                </details>

                <details className="group bg-white rounded-2xl p-6 shadow-sm border border-slate-100 [&_summary::-webkit-details-marker]:hidden open:bg-slate-50 transition-colors">
                    <summary className="flex items-center justify-between cursor-pointer list-none font-bold text-lg text-slate-900">
                        <span>Do I need to verify my identity?</span>
                        <span className="transition group-open:rotate-180">
                            <svg fill="none" height="24" shapeRendering="geometricPrecision" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
                        </span>
                    </summary>
                    <p className="text-slate-600 mt-4 group-open:animate-fadeIn">
                        Most data-only eSIMs for {countryName} do not require identity verification (eKYC). If required by local regulations, the process is simple and quick within our app.
                    </p>
                </details>

                <details className="group bg-white rounded-2xl p-6 shadow-sm border border-slate-100 [&_summary::-webkit-details-marker]:hidden open:bg-slate-50 transition-colors">
                    <summary className="flex items-center justify-between cursor-pointer list-none font-bold text-lg text-slate-900">
                        <span>Can I keep my WhatsApp number?</span>
                        <span className="transition group-open:rotate-180">
                            <svg fill="none" height="24" shapeRendering="geometricPrecision" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
                        </span>
                    </summary>
                    <p className="text-slate-600 mt-4 group-open:animate-fadeIn">
                        Yes! You can keep using WhatsApp, iMessage, and Telegram with your primary number while using your eSIM for data.
                    </p>
                </details>
            </div>
        </section>
    );
};
