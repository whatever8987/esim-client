import { useState } from "react";
import { FAQItem } from "@/sections/FAQSection/components/FAQItem";

const faqData = [
  {
    question: "Is it necessary to install my eSIM before traveling?",
    answer: "It's best to install your eSIM 1-2 days before your trip to ensure a smooth setup, as a reliable Wi-Fi or data connection is required for the installation process."
  },
  {
    question: "What distinguishes eSIM data from a traditional cell plan?",
    answer: "eSIM data plans are digital-only and don't require a physical SIM card. They offer more flexibility, instant activation, and the ability to switch between carriers without changing physical cards. Traditional cell plans require a physical SIM card and may involve longer activation times."
  },
  {
    question: "How does an eSIM work?",
    answer: "An eSIM (embedded SIM) is a digital SIM that's built into your device. Instead of inserting a physical card, you download a carrier profile to activate your plan. Once installed, it works just like a traditional SIM card for calls, texts, and data."
  },
  {
    question: "Does My Phone Support eSIM?",
    answer: "Most modern smartphones support eSIM, including iPhone XS and newer, Google Pixel 3 and newer, Samsung Galaxy S20 and newer, and many other recent models. Check your phone's settings or manufacturer's website to confirm eSIM compatibility."
  },
  {
    question: "Can I Use the eSIM on Multiple Devices or Reuse It After Removal?",
    answer: "No, each eSIM is tied to a single device and cannot be transferred or reused once removed. If you need service on multiple devices, you'll need to purchase separate eSIM plans for each device."
  },
  {
    question: "Can I share data with other devices?",
    answer: "Yes, if your device supports mobile hotspot functionality, you can share your eSIM data connection with other devices via Wi-Fi tethering. However, check your plan's terms as some carriers may have restrictions on hotspot usage."
  }
];

export const FAQAccordion = () => {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  const handleToggle = (index: number) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <div className="box-border caret-transparent w-full px-2">
      {faqData.map((faq, index) => (
        <FAQItem
          key={index}
          question={faq.question}
          answer={faq.answer}
          isExpanded={expandedIndex === index}
          onToggle={() => handleToggle(index)}
        />
      ))}
    </div>
  );
};
