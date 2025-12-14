export const FooterBrand = () => {
  return (
    <div className="box-border caret-transparent mb-10 md:mb-0">
      <img
        src="https://c.animaapp.com/mj5etay1hpgcov/assets/icon-42.svg"
        alt="Icon"
        className="text-sky-950 box-border caret-transparent w-[120px] md:w-[280px]"
      />
      <div className="box-border caret-transparent text-start md:text-center">
        <a
          href="mailto://support@iroamly.com"
          className="text-sky-500 text-[15px] font-semibold box-border caret-transparent leading-[22px] text-start underline md:text-center"
        >
          support@iroamly.com
        </a>
      </div>
      <div className="[align-items:normal] box-border caret-transparent gap-x-3 flex flex-row flex-wrap gap-y-3 mt-3 md:items-center md:flex-col md:mt-10">
        <a
          href="https://apps.apple.com/app/iroamly-travel-esim/id6505045793"
          aria-label="Download Our App from the App Store"
          className="box-border caret-transparent block"
        >
          <img
            src="https://c.animaapp.com/mj5etay1hpgcov/assets/app-store-outline.svg"
            alt="Download on the App Store"
            className="aspect-[auto_131_/_42] box-border caret-transparent max-w-full w-[131px]"
          />
        </a>
        <a
          href="https://play.google.com/store/apps/details?id=com.iroamly.iroamlyapp&hl=en"
          aria-label="Download Our App from the Google Play"
          className="box-border caret-transparent block"
        >
          <img
            src="https://c.animaapp.com/mj5etay1hpgcov/assets/google-play-outline.svg"
            alt="Download on the Google Play"
            className="aspect-[auto_133_/_42] box-border caret-transparent max-w-full w-[133px]"
          />
        </a>
      </div>
    </div>
  );
};
