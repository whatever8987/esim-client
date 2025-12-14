
import { Search } from "lucide-react";

export const SearchInput = () => {
  return (
    <div className="relative max-w-xl group">
      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
        <Search className="h-5 w-5 text-gray-400 group-focus-within:text-primary transition-colors" />
      </div>
      <input
        type="text"
        className="block w-full pl-12 pr-4 py-4 rounded-xl border border-transparent bg-white shadow-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
        placeholder="Where are you traveling next?"
      />
      <button className="absolute right-2 top-2 bottom-2 bg-primary text-white rounded-lg px-6 font-medium hover:bg-primary-dark transition-colors">
        Search
      </button>
    </div>
  );
};
