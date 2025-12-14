export type NavButtonProps = {
  label: string;
};

export const NavButton = (props: NavButtonProps) => {
  return (
    <button className="text-[15px] items-center bg-transparent caret-transparent gap-x-1 flex h-full leading-[22.5px] min-h-0 min-w-0 text-center p-0 md:min-h-[auto] md:min-w-[auto]">
      <span className="box-border caret-transparent block min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
        {props.label}
      </span>
      <img
        src="https://c.animaapp.com/mj5etay1hpgcov/assets/icon-3.svg"
        alt="Icon"
        className="box-border caret-transparent w-5"
      />
    </button>
  );
};
