import { Navbar } from "@/sections/Header/components/Navbar";

interface HeaderProps {
  className?: string; // Allow custom styles overrides
}

export const Header = ({ className = "" }: HeaderProps) => {
  return (
    <header className={`sticky top-0 z-50 backdrop-blur-xl border-b border-white/10 transition-all duration-300 ${className}`}>
      <Navbar />
    </header>
  );
};
