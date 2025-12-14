import { FAQAccordion } from "@/sections/FAQSection/components/FAQAccordion";

export const FAQSection = () => {
  return (
    <section className="box-border caret-transparent mt-[60px] md:mt-[100px]">
      <div className="box-border caret-transparent gap-x-5 flex flex-col max-w-none gap-y-8 w-full mx-auto px-3 md:flex-row md:max-w-[1204px]">
        <div className="box-border caret-transparent w-auto md:w-[400px]">
          <h2 className="text-[22px] font-semibold box-border caret-transparent leading-[30.25px] text-center md:text-[32px] md:leading-[44px]">
            Frequently Asked Questions
          </h2>
        </div>
        <div className="box-border caret-transparent basis-[0%] grow">
          <FAQAccordion />
        </div>
      </div>
    </section>
  );
};
