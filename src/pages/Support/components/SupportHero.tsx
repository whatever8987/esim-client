export const SupportHero = () => {
  return (
    <section className="relative">
      <div className="relative z-10 max-w-2xl mx-auto text-center text-white">
        <h1 className="text-3xl md:text-5xl font-bold mb-6">
          How can we help you?
        </h1>
        <p className="text-lg text-white/90 mb-10">
          Find answers to common questions or get in touch with our support team
        </p>

        <div className="relative flex items-center bg-white rounded-full shadow-lg border-2 border-transparent focus-within:border-brand-300 transition-all">
          <input
            type="text"
            placeholder="Search for help..."
            className="flex-grow bg-transparent text-slate-800 placeholder-slate-400 px-6 py-4 rounded-l-full focus:outline-none"
          />
          <button className="bg-brand-600 hover:bg-brand-700 text-white px-8 py-4 rounded-full m-1 transition-colors font-medium cursor-pointer">
            Search
          </button>
        </div>
      </div>
    </section>
  );
};
