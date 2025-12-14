export const ContactSection = () => {
  return (
    <section className="relative box-border caret-transparent min-h-[300px] mt-20">
      <img
        src="https://c.animaapp.com/mj5etay1hpgcov/assets/icon-35.svg"
        alt="Icon"
        className="absolute box-border caret-transparent hidden h-full transform-none w-full z-[-1] left-2/4 top-0 md:block md:translate-x-[-50.0%]"
      />
      <img
        src="https://c.animaapp.com/mj5etay1hpgcov/assets/icon-36.svg"
        alt="Icon"
        className="absolute box-border caret-transparent block h-full w-full z-[-1] left-0 top-0 md:hidden"
      />
      <div className="box-border caret-transparent max-w-none w-full mx-auto px-3 md:max-w-[1204px]">
        <div className="text-white box-border caret-transparent text-center py-16">
          <h2 className="text-[22px] font-semibold box-border caret-transparent leading-[30.25px] mb-4 md:text-[32px] md:leading-[44px]">
            Still Need Help?
          </h2>
          <p className="box-border caret-transparent mb-8 max-w-[600px] mx-auto">
            Can't find what you're looking for? Our support team is here to help you 24/7
          </p>
          <div className="items-center box-border caret-transparent gap-x-5 flex flex-wrap justify-center gap-y-4">
            <a
              href="mailto:support@iroamly.com"
              className="text-white bg-sky-500 box-border caret-transparent inline-flex items-center gap-x-2 px-8 py-3 rounded-md font-medium"
            >
              <img
                src="https://c.animaapp.com/mj5etay1hpgcov/assets/icon-15.svg"
                alt="Email"
                className="box-border caret-transparent h-5 w-5"
              />
              Email Support
            </a>
            <a
              href="#"
              className="text-white bg-transparent border-2 border-white box-border caret-transparent inline-flex items-center gap-x-2 px-8 py-3 rounded-md font-medium border-solid"
            >
              Live Chat
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
