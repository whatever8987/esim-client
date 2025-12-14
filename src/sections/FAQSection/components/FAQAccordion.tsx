import { FAQItem } from "@/sections/FAQSection/components/FAQItem";

export const FAQAccordion = () => {
  return (
    <div className="box-border caret-transparent w-full px-2">
      <FAQItem
        question="Is it necessary to install my eSIM before traveling?"
        isExpanded={true}
        answer="It's best to install your eSIM 1-2 days before your trip to ensure a smooth setup, as a reliable Wi-Fi or data connection is required for the installation process."
      />
      <FAQItem
        question="What distinguishes eSIM data from a traditional cell plan?"
        isExpanded={false}
      />
      <FAQItem question="How does an eSIM work?" isExpanded={false} />
      <FAQItem question="Does My Phone Support eSIM?" isExpanded={false} />
      <FAQItem
        question="Can I Use the eSIM on Multiple Devices or Reuse It After Removal?"
        isExpanded={false}
      />
      <FAQItem
        question="Can I share data with other devices?"
        isExpanded={false}
      />
    </div>
  );
};
