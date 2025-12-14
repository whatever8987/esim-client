import { NavButton } from "@/sections/Header/components/NavButton";
import { NavLink } from "@/sections/Header/components/NavLink";

export const DesktopNav = () => {
  return (
    <div className="items-center box-border caret-transparent gap-x-4 hidden min-h-0 min-w-0 md:gap-x-5 md:flex md:min-h-[auto] md:min-w-[auto]">
      <NavButton label="Destination" />
      <NavLink href="/support/">Support</NavLink>
      <NavButton label="Travel Tips" />
      <NavLink href="/order-search/">Order Search</NavLink>
    </div>
  );
};
