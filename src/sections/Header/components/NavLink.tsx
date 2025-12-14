export type NavLinkProps = {
  href: string;
  children: React.ReactNode;
};

export const NavLink = (props: NavLinkProps) => {
  return (
    <a
      href={props.href}
      className="text-[15px] items-center box-border caret-transparent flex leading-[22.5px] min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]"
    >
      {props.children}
    </a>
  );
};
