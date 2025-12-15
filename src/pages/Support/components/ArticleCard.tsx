export type ArticleCardProps = {
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
};

export const ArticleCard = (props: ArticleCardProps) => {
  return (
    <a
      href="#"
      className="bg-white shadow-[rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0.1)_0px_1px_3px_0px,rgba(0,0,0,0.06)_0px_1px_2px_0px] box-border caret-transparent flex flex-col p-5 rounded-xl hover:shadow-[rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0.1)_0px_4px_6px_-1px,rgba(0,0,0,0.06)_0px_2px_4px_-1px] transition-shadow"
    >
      <div className="items-center box-border caret-transparent gap-x-2 flex mb-3">
        <span className="text-brand-600 text-xs font-medium bg-brand-50 box-border caret-transparent leading-4 px-2 py-1 rounded">
          {props.category}
        </span>
        <span className="text-slate-600 text-xs box-border caret-transparent leading-4">
          {props.readTime}
        </span>
      </div>
      <h3 className="text-base font-semibold box-border caret-transparent leading-6 mb-2">
        {props.title}
      </h3>
      <p className="text-slate-600 text-sm box-border caret-transparent leading-5">
        {props.excerpt}
      </p>
    </a>
  );
};
