import { FAQItem } from "@/sections/FAQSection/components/FAQItem";

export const MalaysiaFAQSection = () => {
  return (
    <section className="box-border caret-transparent mt-20">
      <div className="box-border caret-transparent max-w-none w-full mx-auto px-3 md:max-w-[1204px]">
        <h2 className="text-[22px] font-semibold box-border caret-transparent leading-[30.25px] text-center mb-8 md:text-[32px] md:leading-[44px]">
          Frequently Asked Questions
        </h2>
        <div className="box-border caret-transparent max-w-[900px] mx-auto">
          <FAQItem
            question="Does my phone support eSIM?"
            isExpanded={false}
          />
          <FAQItem
            question="When should I install my Malaysia eSIM?"
            isExpanded={false}
          />
          <FAQItem
            question="Can I use my eSIM for calls and texts?"
            isExpanded={false}
          />
          <FAQItem
            question="What happens if I run out of data?"
            isExpanded={false}
          />
          <FAQItem
            question="Can I share my eSIM data with other devices?"
            isExpanded={false}
          />
        </div>
      </div>
    </section>
  );
};
