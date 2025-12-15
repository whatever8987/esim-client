export type CountryHeroProps = {
    countryName: string;
    flag: string; // URL or Emoji
    description?: string;
};

export const CountryHero = ({ countryName, flag, description }: CountryHeroProps) => {
    const isFlagUrl = flag.startsWith('http') || flag.startsWith('/');

    return (
        <section className="relative">
            <div className="max-w-[1204px] mx-auto text-center text-white relative px-6">
                {/* Background Pattern - Removed */}

                <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center">
                    {isFlagUrl ? (
                        <img
                            src={flag}
                            alt={`${countryName} flag`}
                            className="h-16 w-auto rounded-lg shadow-lg mb-6"
                        />
                    ) : (
                        <div className="h-20 w-20 flex items-center justify-center bg-white/20 backdrop-blur-sm rounded-2xl mb-6 text-6xl shadow-lg">
                            {flag}
                        </div>
                    )}

                    <h1 className="text-4xl md:text-6xl font-bold mb-6">
                        {countryName} eSIM
                    </h1>
                    <p className="text-lg md:text-xl text-white/90 leading-relaxed max-w-2xl">
                        {description || `Stay connected throughout your adventure in ${countryName} with Universal eSIM's affordable plans. Enjoy fast 4G/LTE/5G speeds.`}
                    </p>
                </div>
            </div>
        </section>
    );
};
