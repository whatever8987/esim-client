import { useState } from "react";

export const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "What is an eSIM?",
      answer: "An eSIM is a digital SIM that allows you to activate a cellular plan without having to use a physical SIM card. It's embedded in your device and can be activated remotely."
    },
    {
      question: "How do I install an eSIM?",
      answer: "After purchasing, you'll receive a QR code via email. Simply scan this code with your device's camera in the Settings app, and your eSIM will be installed automatically. The entire process takes less than 2 minutes."
    },
    {
      question: "Which devices support eSIM?",
      answer: "Most modern smartphones support eSIM, including iPhone XS and newer, Google Pixel 3 and newer, Samsung Galaxy S20 and newer, and many other devices. Check your device settings to confirm eSIM compatibility."
    },
    {
      question: "Can I use eSIM and physical SIM together?",
      answer: "Yes! Most eSIM-compatible devices support dual SIM functionality, allowing you to use both your eSIM and physical SIM card simultaneously. This is perfect for keeping your home number active while using local data."
    },
    {
      question: "When does my eSIM plan activate?",
      answer: "Your eSIM plan activates when you turn on data roaming in your destination country. You can install the eSIM before your trip, and it will only start using data once you arrive and enable it."
    },
    {
      question: "What happens if I run out of data?",
      answer: "You can easily top up your data plan through our app or website. Simply log into your account, select your active eSIM, and purchase additional data. The top-up is instant and doesn't require reinstalling the eSIM."
    }
  ];

  return (
    <section className="relative mt-24 md:mt-32 px-4 md:px-6 py-20 md:py-28 bg-gradient-to-b from-slate-50 to-white">
      <div className="max-w-[1280px] mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 text-blue-700 font-semibold text-sm mb-6">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>Got Questions?</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
            Frequently Asked
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">
              Questions
            </span>
          </h2>

          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Everything you need to know about RoamFree eSIM
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden transition-all duration-300 hover:shadow-md"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-6 text-left transition-colors hover:bg-slate-50"
              >
                <span className="text-lg font-semibold text-slate-900 pr-8">
                  {faq.question}
                </span>
                <div className={`flex-shrink-0 w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center transition-transform duration-300 ${openIndex === index ? 'rotate-180 bg-blue-600' : ''}`}>
                  <svg className={`w-5 h-5 transition-colors ${openIndex === index ? 'text-white' : 'text-blue-600'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </button>

              {/* Answer */}
              <div className={`transition-all duration-300 ease-in-out ${openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
                <div className="px-6 pb-6 pt-0">
                  <div className="pt-4 border-t border-slate-100">
                    <p className="text-slate-600 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Still have questions CTA */}
        <div className="mt-16 text-center p-8 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl border border-blue-100">
          <h3 className="text-2xl font-bold text-slate-900 mb-3">
            Still have questions?
          </h3>
          <p className="text-slate-600 mb-6">
            Our support team is here to help you 24/7
          </p>
          <a
            href="/support"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-brand-600 to-brand-700 hover:from-brand-700 hover:to-brand-800 text-white font-semibold rounded-xl shadow-lg shadow-brand-500/50 hover:shadow-xl hover:shadow-brand-500/60 transition-all duration-300 hover:scale-105 active:scale-95"
          >
            <span>Contact Support</span>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};
