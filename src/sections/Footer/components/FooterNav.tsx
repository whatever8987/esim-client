import { FooterColumn } from "@/sections/Footer/components/FooterColumn";

export const FooterNav = () => {
  return (
    <ul className="box-border caret-transparent gap-x-5 flex basis-[0%] flex-col grow list-none pl-0 pt-0 md:flex-row md:pt-[60px]">
      <FooterColumn
        title="Popular Countries"
        iconUrl="https://c.animaapp.com/mj5etay1hpgcov/assets/icon-43.svg"
        links={[
          { href: "/united-states-esim/", text: "United States" },
          { href: "/united-kingdom-esim/", text: "United Kingdom" },
          { href: "/turkey-esim/", text: "Türkiye" },
          { href: "/france-esim/", text: "France" },
          { href: "/thailand-esim/", text: "Thailand" },
          { href: "/japan-esim/", text: "Japan" },
          { href: "/italy-esim/", text: "Italy" },
          { href: "/india-esim/", text: "India" },
          { href: "/spain-esim/", text: "Spain" },
        ]}
      />
      <FooterColumn
        title="Partner With Us"
        iconUrl="https://c.animaapp.com/mj5etay1hpgcov/assets/icon-43.svg"
        links={[
          { href: "https://www.universalesim.com/", text: "Wholesale Platform" },
          {
            href: "https://app.impact.com/campaign-campaign-info-v2/iRoamly-Travel-eSIM.brand", // Keeping external ID as it might be specific
            text: "Affiliate Program",
          },
          { href: "/api/", text: "API Docs" },
        ]}
      />
      <FooterColumn
        title="About Us"
        iconUrl="https://c.animaapp.com/mj5etay1hpgcov/assets/icon-43.svg"
        links={[
          { href: "/about/", text: "About Universal eSIM" },
          { href: "/contact/", text: "Contact Us" },
        ]}
      />
      <FooterColumn
        title="More Info"
        iconUrl="https://c.animaapp.com/mj5etay1hpgcov/assets/icon-43.svg"
        links={[
          { href: "/support/", text: "Support Center" },
          { href: "/travel-data-calculator/", text: "Data Calculator" },
          { href: "/esim-reviews/", text: "eSIM Reviews" },
          { href: "/authors/", text: "Authors Team" },
          {
            href: "/support/setup/esim-support-list.html",
            text: "Supported eSIM Devices",
          },
        ]}
      />
    </ul>
  );
};
