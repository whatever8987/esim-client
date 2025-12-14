export const MobileMenuButton = () => {
  return (
    <button
      type="button"
      aria-label="toggle menu"
      className="text-white bg-transparent caret-transparent block min-h-[auto] min-w-[auto] text-center py-1.5 md:hidden md:min-h-0 md:min-w-0"
    >
      <img
        src="https://c.animaapp.com/mj5etay1hpgcov/assets/icon-1.svg"
        alt="Icon"
        className="box-border caret-transparent h-5 w-5"
      />
    </button>
  );
};
