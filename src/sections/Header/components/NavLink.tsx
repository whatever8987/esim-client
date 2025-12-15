export type NavLinkProps = {
  href: string;
  children: React.ReactNode;
};

export const NavLink = (props: NavLinkProps) => {
  return (
    <a
      href={props.href}
      className="text-white/80 hover:text-white text-sm font-medium transition-colors duration-200 relative group"
    >
      {props.children}
      <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-brand-500 to-accent-500 group-hover:w-full transition-all duration-300"></span>
    </a>
  );
};
