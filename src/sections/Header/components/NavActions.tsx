import { SignUpButton } from "@/components/SignUpButton";
import { IconButton } from "@/components/IconButton";
import { LanguageSelector } from "@/components/LanguageSelector";

export const NavActions = () => {
  return (
    <div className="items-center box-border caret-transparent gap-x-[normal] flex md:gap-x-6">
      <SignUpButton />
      <IconButton
        ariaLabel="search"
        iconSrc="https://c.animaapp.com/mj5etay1hpgcov/assets/icon-4.svg"
        variant="hidden min-h-0 min-w-0 md:flex md:min-h-[auto] md:min-w-[auto]"
      />
      <IconButton
        ariaLabel="Shopping cart"
        iconSrc="https://c.animaapp.com/mj5etay1hpgcov/assets/icon-5.svg"
        variant="relative flex"
      />
      <LanguageSelector />
    </div>
  );
};
