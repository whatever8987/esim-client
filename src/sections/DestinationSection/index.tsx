import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { SearchInput } from "@/components/SearchInput";
import { TabNavigation } from "@/components/TabNavigation";
import { Button } from "@/components/Button";
import { DestinationGrid } from "@/sections/DestinationSection/components/DestinationGrid";
import { RegionalPlansAccordion } from "@/sections/DestinationSection/components/RegionalPlansAccordion";
import { useEsim } from "@/hooks/useEsim";
import { Country } from "@/api/types/esim";

export const DestinationSection = () => {
  const [activeTab, setActiveTab] = React.useState("Popular Countries");
  const tabs = ["Popular Countries", "Regional Plans"];
  const { fetchPopularCountries, loading } = useEsim();
  const [countries, setCountries] = React.useState<Country[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    const loadCountries = async () => {
      const data = await fetchPopularCountries();
      setCountries(data);
    };
    loadCountries();
  }, [fetchPopularCountries]);

  return (
    <section className="relative mt-24 md:mt-32 px-4 md:px-6 py-16 md:py-20 bg-gradient-to-b from-slate-50 to-white">
      {/* Background decorative elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand-100/30 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent-100/30 rounded-full blur-3xl"></div>

      <div className="max-w-[1280px] mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Where are you traveling?
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Choose from 150+ destinations worldwide with instant eSIM activation
          </p>
        </div>

        {/* Search Bar */}
        <div className="relative flex justify-center mb-12 max-w-2xl mx-auto">
          <SearchInput />
        </div>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-10">
          <TabNavigation
            tabs={tabs}
            activeTab={activeTab}
            onTabChange={setActiveTab}
          />
        </div>

        {/* Content */}
        {activeTab === "Popular Countries" && (
          <div className="w-full">
            {loading ? (
              <div className="flex flex-col items-center justify-center py-16">
                <div className="animate-spin rounded-full h-16 w-16 border-4 border-brand-600 border-t-transparent mb-4"></div>
                <p className="text-slate-600 font-medium">Loading destinations...</p>
              </div>
            ) : (
              <>
                <DestinationGrid countries={countries} />

                <div className="flex justify-center w-full mt-16">
                  <Button
                    variant="primary"
                    onClick={() => navigate('/all-esim')}
                  >
                    View all destinations
                  </Button>
                </div>
              </>
            )}
          </div>
        )}

        {activeTab === "Regional Plans" && (
          <div className="w-full">
            <RegionalPlansAccordion />
          </div>
        )}
      </div>
    </section>
  );
};
