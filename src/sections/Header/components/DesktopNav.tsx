import { NavLink } from "@/sections/Header/components/NavLink";

export const DesktopNav = () => {
  return (
    <nav className="flex items-center space-x-8">
      <NavLink href="/support/">Support</NavLink>
      <NavLink href="/gift-cards">Gift Cards</NavLink>
    </nav>
  );
};
