import { useNavigate } from "react-router-dom";
import { Button } from "@/components/Button";

export const HeroSection = () => {
  const navigate = useNavigate();

  return (
    <div className="relative max-w-[1280px] mx-auto px-5 md:px-8 pt-16 md:pt-28 pb-20 md:pb-32">
      {/* Background decorative elements */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-brand-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-accent-500/10 rounded-full blur-3xl"></div>

      <div className="relative z-10 text-center max-w-4xl mx-auto">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-8">
          <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
          <span className="text-white/90 text-sm font-medium">Trusted by 50,000+ travelers worldwide</span>
        </div>

        {/* Main Headline */}
        <h1 className="text-white text-[42px] sm:text-[56px] md:text-[72px] font-bold leading-[1.1] tracking-tight mb-6">
          Travel Without Limits.
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 via-brand-300 to-accent-400">
            Stay Connected Everywhere.
          </span>
        </h1>

        {/* Subheadline */}
        <p className="text-white/70 text-lg sm:text-xl md:text-2xl leading-relaxed mb-12 max-w-3xl mx-auto">
          Instant eSIM activation in 150+ countries. No roaming fees, no physical SIM cards, no hassle.
        </p>

        {/* CTA Buttons - Standardized */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <Button
            variant="primary"
            onClick={() => navigate('/all-esim')}
          >
            Browse All Destinations
          </Button>

          <Button
            variant="secondary"
            onClick={() => navigate('/gift-cards')}
          >
            Gift Cards
          </Button>
        </div>

        {/* Trust Indicators */}
        <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12 pt-8 border-t border-white/10">
          {/* Rating */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <div className="text-left">
              <div className="text-white font-bold text-lg">4.8</div>
              <div className="text-white/60 text-xs">50K+ reviews</div>
            </div>
          </div>

          {/* Countries */}
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-brand-500/20 to-accent-500/20 flex items-center justify-center">
              <span className="text-2xl">🌍</span>
            </div>
            <div className="text-left">
              <div className="text-white font-bold text-lg">150+</div>
              <div className="text-white/60 text-xs">Countries</div>
            </div>
          </div>

          {/* Instant */}
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center">
              <svg className="w-6 h-6 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <div className="text-left">
              <div className="text-white font-bold text-lg">Instant</div>
              <div className="text-white/60 text-xs">Activation</div>
            </div>
          </div>
        </div>

        {/* App Store Links */}
        <div className="mt-12 pt-8 border-t border-white/5">
          <p className="text-white/40 text-sm mb-4">Also available on mobile</p>
          <div className="flex items-center justify-center gap-4">
            <a
              href="https://apps.apple.com/app/iroamly-travel-esim/id6505045793"
              aria-label="Download on App Store"
              className="opacity-50 hover:opacity-100 transition-opacity duration-200"
            >
              <img
                src="https://c.animaapp.com/mj5etay1hpgcov/assets/icon-16.svg"
                alt="App Store"
                className="h-[32px] w-auto"
              />
            </a>
            <a
              href="https://play.google.com/store/apps/details?id=com.iroamly.iroamlyapp&hl=en"
              aria-label="Get it on Google Play"
              className="opacity-50 hover:opacity-100 transition-opacity duration-200"
            >
              <img
                src="https://c.animaapp.com/mj5etay1hpgcov/assets/icon-17.svg"
                alt="Google Play"
                className="h-[32px] w-auto"
              />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
