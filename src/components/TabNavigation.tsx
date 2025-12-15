export const TabNavigation = ({ tabs, activeTab, onTabChange }: any) => {
  return (
    <div className="flex gap-4 overflow-x-auto pb-4">
      {tabs.map((tab: string) => (
        <button
          key={tab}
          onClick={() => onTabChange(tab)}
          className={`px-8 py-3 rounded-xl whitespace-nowrap font-semibold transition-all duration-300 ${activeTab === tab
              ? "bg-gradient-to-r from-brand-600 to-brand-700 text-white shadow-lg hover:shadow-xl hover:scale-105"
              : "bg-white text-gray-600 hover:bg-gray-50 border border-gray-200 hover:scale-105"
            }`}
        >
          {tab}
        </button>
      ))}
    </div>
  );
};
