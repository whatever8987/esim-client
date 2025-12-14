import { MobileMenuButton } from "@/sections/Header/components/MobileMenuButton";
import { Logo } from "@/components/Logo";
import { DesktopNav } from "@/sections/Header/components/DesktopNav";
import { NavActions } from "@/sections/Header/components/NavActions";

export const Navbar = () => {
  return (
    <div className="box-border caret-transparent pt-3 px-2 md:px-3">
      <div className="box-border caret-transparent flex justify-between max-w-none w-full mx-auto px-3 py-1.5 md:max-w-[1204px] md:py-0">
        <MobileMenuButton />
        <Logo />
        <div className="text-white/80 font-semibold box-border caret-transparent gap-x-5 flex basis-auto grow-0 justify-between md:basis-[0%] md:grow">
          <DesktopNav />
          <NavActions />
        </div>
      </div>
    </div>
  );
};
