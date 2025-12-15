export const ContactSection = () => {
  return (
    <section className="relative mt-20 mb-20 px-3">
      <div className="max-w-[1204px] mx-auto bg-gradient-to-r from-brand-600 to-accent-600 rounded-[32px] overflow-hidden shadow-2xl relative">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <circle cx="0" cy="100" r="40" fill="white" />
            <circle cx="100" cy="0" r="40" fill="white" />
          </svg>
        </div>

        <div className="max-w-none w-full mx-auto px-6 md:px-12 py-16 text-center text-white relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Still Need Help?
          </h2>
          <p className="text-lg text-white/90 mb-10 max-w-2xl mx-auto">
            Can't find what you're looking for? Our support team is here to help you 24/7.
          </p>
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-6">
            <a
              href="mailto:support@universalesim.com"
              className="group flex items-center justify-center gap-3 bg-white text-brand-600 px-8 py-4 rounded-full font-bold shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 min-w-[200px]"
            >
              Email Support
            </a>
            <button
              className="flex items-center justify-center gap-3 bg-white/10 backdrop-blur-md border border-white/30 text-white px-8 py-4 rounded-full font-bold hover:bg-white/20 transition-all min-w-[200px]"
            >
              Live Chat
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
