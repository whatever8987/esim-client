import { TestimonialCard } from "@/sections/TestimonialsSection/components/TestimonialCard";

export const TestimonialCarousel = () => {
  return (
    <div className="relative box-border caret-transparent list-none max-w-[500px] w-full z-[1] overflow-hidden mx-auto">
      <div className="relative caret-transparent flex h-full w-full z-[1]">
        <div className="relative box-border caret-transparent shrink-0 h-full w-[335px] mr-[50px] md:w-[500px]">
          <div className="box-border caret-transparent flex flex-col gap-y-4">
            <TestimonialCard
              variant="bg-[linear-gradient(90deg,rgb(215,17,162),rgb(252,5,95),rgb(255,111,31),rgb(255,185,45))] origin-[100%_100%] mx-4 md:ml-8"
              avatarUrl="https://c.animaapp.com/mj5etay1hpgcov/assets/avatar-1.png"
              name="Mike Crichton"
              username="4d"
              timeAgo="1d"
              iconUrl="https://c.animaapp.com/mj5etay1hpgcov/assets/icon-27.svg"
              testimonialText="Amazing value for money with iRoamly! Their plans are super affordable"
              footerType="simple"
              simpleFooterTime="1d"
              simpleFooterLikes="79 likes"
            />
            <TestimonialCard
              variant="bg-sky-500 origin-[100%_100%] ml-8 md:ml-20"
              avatarUrl="https://c.animaapp.com/mj5etay1hpgcov/assets/avatar-2.png"
              name="Sarah Lily"
              username="@sarahlily"
              timeAgo=""
              iconUrl="https://c.animaapp.com/mj5etay1hpgcov/assets/icon-28.svg"
              testimonialText="Finally, a service that offers unlimited data! iRoamly has been a game-changer for my travels"
              footerType="social"
              socialStats={{
                icon1Url:
                  "https://c.animaapp.com/mj5etay1hpgcov/assets/icon-29.svg",
                icon1Count: "843K",
                icon2Url:
                  "https://c.animaapp.com/mj5etay1hpgcov/assets/icon-30.svg",
                icon2Count: "421",
                icon3Url:
                  "https://c.animaapp.com/mj5etay1hpgcov/assets/icon-31.svg",
                icon3Count: "63",
                icon4Url:
                  "https://c.animaapp.com/mj5etay1hpgcov/assets/icon-32.svg",
                icon4Count: "732",
              }}
            />
            <TestimonialCard
              variant="bg-[linear-gradient(90deg,rgb(215,17,162),rgb(252,5,95),rgb(255,111,31),rgb(255,185,45))] origin-[100%_100%] mr-4"
              avatarUrl="https://c.animaapp.com/mj5etay1hpgcov/assets/avatar-3.png"
              name="Emily Andrew"
              username=""
              timeAgo="1d"
              iconUrl="https://c.animaapp.com/mj5etay1hpgcov/assets/icon-27.svg"
              testimonialText="The signal strength and internet speed with iRoamly are unbeatable. Highly recommend!"
              footerType="simple"
              simpleFooterTime="1d"
              simpleFooterLikes="127 likes"
            />
          </div>
        </div>
        <div className="relative box-border caret-transparent shrink-0 h-full w-[335px] mr-[50px] md:w-[500px]">
          <div className="box-border caret-transparent flex flex-col gap-y-4">
            <TestimonialCard
              variant="bg-[linear-gradient(90deg,rgb(215,17,162),rgb(252,5,95),rgb(255,111,31),rgb(255,185,45))] mx-4 md:ml-8"
              avatarUrl="https://c.animaapp.com/mj5etay1hpgcov/assets/avatar-4.png"
              name="David Channy"
              username="@dchanny943"
              timeAgo=""
              iconUrl="https://c.animaapp.com/mj5etay1hpgcov/assets/icon-27.svg"
              testimonialText="I love the flexibility iRoamly offers with their eSIM packages. The 30-day plan is perfect for long vacations!"
              footerType="social"
              socialStats={{
                icon1Url:
                  "https://c.animaapp.com/mj5etay1hpgcov/assets/icon-29.svg",
                icon1Count: "2.4K",
                icon2Url:
                  "https://c.animaapp.com/mj5etay1hpgcov/assets/icon-30.svg",
                icon2Count: "742",
                icon3Url:
                  "https://c.animaapp.com/mj5etay1hpgcov/assets/icon-31.svg",
                icon3Count: "1.5K",
                icon4Url:
                  "https://c.animaapp.com/mj5etay1hpgcov/assets/icon-32.svg",
                icon4Count: "3.8K",
              }}
            />
            <TestimonialCard
              variant="bg-sky-500"
              avatarUrl="https://c.animaapp.com/mj5etay1hpgcov/assets/avatar-5.png"
              name="Emily Andrew"
              username=""
              timeAgo="1d"
              iconUrl="https://c.animaapp.com/mj5etay1hpgcov/assets/icon-28.svg"
              testimonialText="Impressed by iRoamly's customer service, they got back to me right away with solutions"
              footerType="simple"
              simpleFooterTime="1d"
              simpleFooterLikes="941 likes"
            />
            <TestimonialCard
              variant="bg-[linear-gradient(90deg,rgb(215,17,162),rgb(252,5,95),rgb(255,111,31),rgb(255,185,45))] mr-4"
              avatarUrl="https://c.animaapp.com/mj5etay1hpgcov/assets/avatar-6.png"
              name="Jessica Lee"
              username="@irvisb44_lee"
              timeAgo=""
              iconUrl="https://c.animaapp.com/mj5etay1hpgcov/assets/icon-27.svg"
              testimonialText="The quick response from iRoamly's customer service team is truly impressive. Felt very supported"
              footerType="social"
              socialStats={{
                icon1Url:
                  "https://c.animaapp.com/mj5etay1hpgcov/assets/icon-29.svg",
                icon1Count: "3.1K",
                icon2Url:
                  "https://c.animaapp.com/mj5etay1hpgcov/assets/icon-30.svg",
                icon2Count: "1.2K",
                icon3Url:
                  "https://c.animaapp.com/mj5etay1hpgcov/assets/icon-31.svg",
                icon3Count: "1.6K",
                icon4Url:
                  "https://c.animaapp.com/mj5etay1hpgcov/assets/icon-32.svg",
                icon4Count: "4.6K",
              }}
            />
          </div>
        </div>
        <div className="relative box-border caret-transparent shrink-0 h-full w-[335px] mr-[50px] md:w-[500px]">
          <div className="box-border caret-transparent flex flex-col gap-y-4">
            <TestimonialCard
              variant="bg-[linear-gradient(90deg,rgb(215,17,162),rgb(252,5,95),rgb(255,111,31),rgb(255,185,45))] mx-4 md:ml-8"
              avatarUrl="https://c.animaapp.com/mj5etay1hpgcov/assets/avatar-7.png"
              name="Laura Li"
              username="2w"
              timeAgo="1w"
              iconUrl="https://c.animaapp.com/mj5etay1hpgcov/assets/icon-27.svg"
              testimonialText="Using iRoamly for a month-long journey was the best decision. Great coverage and speed throughout!"
              footerType="simple"
              simpleFooterTime="1w"
              simpleFooterLikes="1.1k likes"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
