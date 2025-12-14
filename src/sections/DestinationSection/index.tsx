import React from "react";
import { SearchInput } from "@/components/SearchInput";
import { TabNavigation } from "@/components/TabNavigation";
import { DestinationGrid } from "@/sections/DestinationSection/components/DestinationGrid";
import { RegionalPlansAccordion } from "@/sections/DestinationSection/components/RegionalPlansAccordion";

export const DestinationSection = () => {
  const [activeTab, setActiveTab] = React.useState("Popular Countries");
  const tabs = ["Popular Countries", "Regional Plans"];

  return (
    <section className="relative box-border caret-transparent min-h-0 mt-[60px] pt-14 pb-20 md:min-h-[859px] md:pb-14">
      <img
        src="https://c.animaapp.com/mj5etay1hpgcov/assets/icon-19.svg"
        alt="Icon"
        className="absolute box-border caret-transparent hidden h-full transform-none w-full z-[-1] left-2/4 top-0 md:block md:translate-x-[-50.0%]"
      />
      <img
        src="https://c.animaapp.com/mj5etay1hpgcov/assets/icon-20.svg"
        alt="Icon"
        className="absolute box-border caret-transparent block h-full w-full z-[-1] left-0 top-0 md:hidden"
      />
      <div className="box-border caret-transparent max-w-none w-full mx-auto px-3 md:max-w-[1204px]">
        <h2 className="text-[22px] font-semibold box-border caret-transparent leading-[30.25px] text-center md:text-[32px] md:leading-[44px]">
          Where are you traveling?
        </h2>
        <div className="relative box-border caret-transparent flex justify-center mt-8">
          <SearchInput />
        </div>
        <div className="items-center box-border caret-transparent flex flex-col justify-center mt-5">
          <TabNavigation
            tabs={tabs}
            activeTab={activeTab}
            onTabChange={setActiveTab}
          />

          {activeTab === "Popular Countries" && (
            <div className="box-border caret-transparent w-full mt-5 md:mt-8">
              <DestinationGrid />
              <div className="box-border caret-transparent flex justify-center w-full mt-8">
                <a
                  href="/all-esim/"
                  className="text-white bg-gradient-to-r from-brand-500 to-accent-500 hover:from-brand-600 hover:to-accent-600 box-border caret-transparent block mx-auto px-8 py-3 rounded-md shadow-lg shadow-brand-200/50 hover:shadow-xl transition-all font-semibold"
                >
                  View all destinations
                </a>
              </div>
            </div>
          )}

          {activeTab === "Regional Plans" && (
            <div className="box-border caret-transparent w-full mt-5 md:mt-8">
              <RegionalPlansAccordion />
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
