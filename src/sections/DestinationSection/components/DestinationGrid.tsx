import { Country } from "@/api/types/esim";
import { DestinationCard } from "@/sections/DestinationSection/components/DestinationCard";

interface DestinationGridProps {
  countries?: Country[];
}

export const DestinationGrid = ({ countries = [] }: DestinationGridProps) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-5 w-full">
      {countries.length > 0 ? (
        countries.map((country) => (
          <DestinationCard
            key={country.iso}
            href={`/${country.name.toLowerCase().replace(/\s+/g, '-')}-esim/`}
            imageSrc={country.flag}
            imageAlt={`${country.name} flag`}
            countryName={country.name}
            hasWrapper={true}
          />
        ))
      ) : (
        <div className="col-span-full py-16 text-center">
          <div className="inline-flex items-center gap-3 text-slate-500">
            <svg className="animate-spin h-6 w-6" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <span className="font-medium">Loading destinations...</span>
          </div>
        </div>
      )}
    </div>
  );
};
