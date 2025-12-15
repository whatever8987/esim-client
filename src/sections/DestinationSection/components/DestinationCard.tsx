export type DestinationCardProps = {
  href: string;
  imageSrc: string;
  imageAlt: string;
  countryName: string;
  hasWrapper?: boolean;
};

export const DestinationCard = (props: DestinationCardProps) => {
  const content = (
    <a
      href={props.href}
      className="group relative bg-white hover:bg-gradient-to-br hover:from-brand-50 hover:to-accent-50 flex items-center gap-4 h-full w-full px-5 py-4 rounded-xl border border-slate-200 hover:border-brand-300 transition-all duration-300 shadow-sm hover:shadow-lg hover:scale-105"
    >
      {/* Flag Container */}
      <div className="flex-shrink-0">
        <div className="bg-slate-50 group-hover:bg-white overflow-hidden rounded-lg flex items-center justify-center w-14 h-10 shadow-sm transition-all duration-300">
          {(props.imageSrc.startsWith('http') || props.imageSrc.startsWith('/')) ? (
            <img
              src={props.imageSrc}
              alt={props.imageAlt}
              className="h-full w-full object-cover rounded-lg"
            />
          ) : (
            <span className="text-3xl leading-none" role="img" aria-label={props.imageAlt}>
              {props.imageSrc}
            </span>
          )}
        </div>
      </div>

      {/* Country Name */}
      <div className="flex-1 min-w-0">
        <span className="text-base font-semibold text-slate-900 group-hover:text-brand-700 transition-colors duration-300 block truncate">
          {props.countryName}
        </span>
        <span className="text-xs text-slate-500 group-hover:text-brand-600 transition-colors duration-300">
          eSIM Available
        </span>
      </div>

      {/* Arrow Icon */}
      <div className="flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <svg className="w-5 h-5 text-brand-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </div>
    </a>
  );

  if (props.hasWrapper === false) {
    return content;
  }

  return (
    <div className="flex">
      {content}
    </div>
  );
};
