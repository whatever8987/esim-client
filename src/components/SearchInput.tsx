import { useState, useEffect, useRef } from "react";
import { Search } from "lucide-react";
import { Button } from "@/components/Button";
import { useEsim } from "@/hooks/useEsim";
import { Country } from "@/api/types/esim";

export const SearchInput = () => {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [filteredCountries, setFilteredCountries] = useState<Country[]>([]);
  const { fetchCountries } = useEsim();
  const [allCountries, setAllCountries] = useState<Country[]>([]);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const loadCountries = async () => {
      const data = await fetchCountries();
      setAllCountries(data);
    };
    loadCountries();
  }, [fetchCountries]);

  useEffect(() => {
    if (query.length > 0) {
      const lowerQuery = query.toLowerCase();
      const filtered = allCountries.filter(
        (country) =>
          country.name.toLowerCase().includes(lowerQuery) ||
          country.iso.toLowerCase().includes(lowerQuery)
      );
      setFilteredCountries(filtered.slice(0, 10)); // Limit to 10 results
      setIsOpen(true);
    } else {
      setFilteredCountries([]);
      setIsOpen(false);
    }
  }, [query, allCountries]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (country: Country) => {
    // Navigate to country page
    window.location.href = `/${country.name.toLowerCase().replace(/\s+/g, "-")}-esim/`;
    setQuery(country.name);
    setIsOpen(false);
  };

  const handleSearch = () => {
    if (query.trim()) {
      window.location.href = `/all-esim?search=${encodeURIComponent(query)}`;
    }
  };

  return (
    <div ref={wrapperRef} className="relative max-w-xl group w-full">
      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
        <Search className="h-5 w-5 text-gray-400 group-focus-within:text-brand-500 transition-colors" />
      </div>
      <input
        type="text"
        className="block w-full pl-12 pr-32 py-4 rounded-xl border border-transparent bg-white shadow-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all"
        placeholder="Where are you traveling next?"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onFocus={() => {
          if (query.length > 0) setIsOpen(true);
        }}
        onKeyDown={(e) => {
          if (e.key === 'Enter') handleSearch();
        }}
      />
      <div className="absolute right-2 top-2 bottom-2">
        <Button
          variant="primary"
          onClick={handleSearch}
          className="h-full py-0 px-6 text-sm"
        >
          Search
        </Button>
      </div>

      {/* Autocomplete Dropdown */}
      {isOpen && filteredCountries.length > 0 && (
        <div className="absolute z-50 w-full mt-2 bg-white rounded-xl shadow-2xl overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
          <ul className="max-h-60 overflow-auto py-2">
            {filteredCountries.map((country) => (
              <li
                key={country.iso}
                onClick={() => handleSelect(country)}
                className="px-4 py-3 hover:bg-gray-50 cursor-pointer flex items-center gap-3 transition-colors"
                role="option"
              >
                <div className="bg-gray-100 w-8 h-6 flex items-center justify-center rounded text-lg shadow-sm">
                  {country.flag.startsWith('http') ? (
                    <img src={country.flag} alt={country.name} className="w-full h-full object-cover rounded" />
                  ) : (
                    <span>{country.flag}</span>
                  )}
                </div>
                <div className="flex flex-col">
                  <span className="font-medium text-gray-900">{country.name}</span>
                  <span className="text-xs text-brand-500 font-medium">eSIM Plan</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};
