import { Logo } from "@/components/Logo";
import { DesktopNav } from "@/sections/Header/components/DesktopNav";
import { NavActions } from "@/sections/Header/components/NavActions";
import { MobileMenu } from "@/sections/Header/components/MobileMenu";

export const Navbar = () => {
  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
      {/* Mobile Menu - Only visible on mobile */}
      <MobileMenu />

      {/* Desktop Header - Hidden on mobile */}
      <div className="hidden md:flex items-center justify-between h-20">
        {/* Logo */}
        <div className="flex items-center">
          <Logo />
        </div>

        {/* Center Navigation */}
        <div className="flex items-center space-x-8">
          <DesktopNav />
        </div>

        {/* Right Actions */}
        <div className="flex items-center">
          <NavActions />
        </div>
      </div>
    </div>
  );
};
