export type CategoryCardProps = {
  iconUrl: string;
  title: string;
  description: string;
  articleCount: string;
};

export const CategoryCard = (props: CategoryCardProps) => {
  return (
    <a
      href="#"
      className="bg-white shadow-[rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0.1)_0px_1px_3px_0px,rgba(0,0,0,0.06)_0px_1px_2px_0px] box-border caret-transparent flex flex-col p-6 rounded-xl hover:shadow-[rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0.1)_0px_4px_6px_-1px,rgba(0,0,0,0.06)_0px_2px_4px_-1px] transition-shadow"
    >
      <div className="bg-blue-50 box-border caret-transparent flex items-center justify-center h-12 w-12 rounded-lg mb-4">
        <img
          src={props.iconUrl}
          alt={props.title}
          className="box-border caret-transparent h-6 w-6"
        />
      </div>
      <h3 className="text-lg font-semibold box-border caret-transparent leading-7 mb-2">
        {props.title}
      </h3>
      <p className="text-slate-600 text-sm box-border caret-transparent leading-5 mb-3">
        {props.description}
      </p>
      <span className="text-brand-600 text-sm font-medium box-border caret-transparent leading-5">
        {props.articleCount} articles
      </span>
    </a>
  );
};
