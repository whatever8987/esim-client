import { RegionAccordion } from "@/sections/DestinationSection/components/RegionAccordion";

export const RegionalPlansAccordion = () => {
  return (
    <div className="box-border caret-transparent gap-x-5 flex flex-wrap gap-y-5">
      <RegionAccordion
        regionName="Asia"
        regionImageUrl="https://c.animaapp.com/mj5etay1hpgcov/assets/asia.png"
        regionImageAlt="asiaimage"
        items={[
          {
            title: "Southeast Asia: 4 Countries",
            href: "/southeast-asia-4-countries-esim/",
          },
          { title: "Asia: 12 Countries", href: "/asia-12-countries-esim/" },
          {
            title: "Central Asia - 4 Countries",
            href: "/central-asia-4-countries-esim/",
          },
          {
            title: "China Mainland & Hong Kong & Macau",
            href: "/china-mainland-hong-kong-macau-esim/",
          },
          { title: "Hong Kong and Macau", href: "/hong-kong-and-macau-esim/" },
          {
            title: "Middle East - 5 Countries",
            href: "/middle-east-5-countries-esim/",
          },
          { title: "Singapore & Malaysia", href: "/singapore-malaysia-esim/" },
          {
            title: "Asia: Singapore &Malaysia &Thailand",
            href: "/singapore-malaysia-thailand-esim/",
          },
        ]}
      />
      <RegionAccordion
        regionName="Europe"
        regionImageUrl="https://c.animaapp.com/mj5etay1hpgcov/assets/europe.png"
        regionImageAlt="europeimage"
        items={[
          {
            title: "Europe - Data & Call - 48 Countries",
            href: "/europe-data-call-48-countries-esim/",
          },
          {
            title: "Europe: 39 countries",
            href: "/europe-35-countries-esim/",
          },
          {
            title: "Balkan Peninsula",
            href: "/balkan-peninsula-esim/",
          },
          {
            title: "Europe - 33 Countries",
            href: "/europe-34-countries-esim/",
          },
        ]}
      />
      <RegionAccordion
        regionName="Africa"
        regionImageUrl="https://c.animaapp.com/mj5etay1hpgcov/assets/africa.png"
        regionImageAlt="africaimage"
        items={[
          {
            title: "Africa -18 Countries",
            href: "/africa-18-countries-esim/",
          },
          {
            title: "Africa -6 Countries",
            href: "/africa-6-countries-esim/",
          },
        ]}
      />
      <RegionAccordion
        regionName="Oceania"
        regionImageUrl="https://c.animaapp.com/mj5etay1hpgcov/assets/oceania.png"
        regionImageAlt="oceaniaimage"
        items={[
          {
            title: "Oceania: Australia & New Zealand",
            href: "/au-nz-esim/",
          },
        ]}
      />
      <RegionAccordion
        regionName="North America"
        regionImageUrl="https://c.animaapp.com/mj5etay1hpgcov/assets/north-america.png"
        regionImageAlt="north-americaimage"
        items={[
          { title: "French West Indies", href: "/french-west-indies-esim/" },
          { title: "North America: USA & Canada", href: "/usa-ca-esim/" },
          { title: "USA & Canada & Mexico", href: "/usa-canada-mexico-esim/" },
        ]}
      />
      <RegionAccordion
        regionName="South America"
        regionImageUrl="https://c.animaapp.com/mj5etay1hpgcov/assets/south-america.png"
        regionImageAlt="south-americaimage"
        items={[
          {
            title: "South America -6 Countries",
            href: "/south-america-6-countries-esim/",
          },
          {
            title: "South America - 8 Countries",
            href: "/south-america-8-countries-esim/",
          },
        ]}
      />
      <RegionAccordion
        regionName="Global"
        regionImageUrl="https://c.animaapp.com/mj5etay1hpgcov/assets/global.png"
        regionImageAlt="globalimage"
        items={[
          { title: "Global: 148 Countries", href: "/global-esim/" },
          {
            title: "Global-147 Countries",
            href: "/global-147-countries-esim/",
          },
          { title: "Global-72 Countries", href: "/global-72-countries-esim/" },
        ]}
      />
    </div>
  );
};
