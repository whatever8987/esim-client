import { TestimonialCarousel } from "@/sections/TestimonialsSection/components/TestimonialCarousel";
import { CarouselControls } from "@/sections/TestimonialsSection/components/CarouselControls";

export const TestimonialsSection = () => {
  return (
    <section className="relative box-border caret-transparent min-h-[584px] mt-20 md:mt-[100px]">
      <img
        src="https://c.animaapp.com/mj5etay1hpgcov/assets/icon-25.svg"
        alt="Icon"
        className="absolute box-border caret-transparent hidden h-full transform-none w-full z-[-1] left-2/4 top-0 md:block md:translate-x-[-50.0%]"
      />
      <img
        src="https://c.animaapp.com/mj5etay1hpgcov/assets/icon-26.svg"
        alt="Icon"
        className="absolute box-border caret-transparent block h-full w-full z-[-1] left-0 top-0 md:hidden"
      />
      <div className="relative box-border caret-transparent gap-x-14 flex flex-col max-w-none min-h-[584px] gap-y-8 w-full mx-auto pt-14 pb-20 px-3 md:flex-row md:max-w-[1204px] md:pb-6">
        <div className="text-white items-center box-border caret-transparent flex basis-[0%] flex-col grow text-center pl-0 md:pl-6">
          <h2 className="text-[22px] font-semibold box-border caret-transparent leading-[30.25px] md:text-[32px] md:leading-[44px]">
            Hear From Our Happy Travelers
          </h2>
          <p className="box-border caret-transparent mt-4 md:mt-8">
            Explore genuine reviews from users who&#39;ve journeyed far and wide
            with iRoamly. Learn how our eSIMs made their travels smoother and
            more connected.
          </p>
          <picture className="box-border caret-transparent block">
            <img
              src="https://c.animaapp.com/mj5etay1hpgcov/assets/review.png"
              alt="review"
              className="aspect-[auto_408_/_286] box-border caret-transparent hidden max-w-full w-[408px] mt-2 md:block"
            />
          </picture>
        </div>
        <div className="box-border caret-transparent basis-[0%] grow-[1.2]">
          <TestimonialCarousel />
        </div>
        <CarouselControls />
      </div>
    </section>
  );
};
