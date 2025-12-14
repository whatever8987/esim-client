

export const TabNavigation = ({ tabs, activeTab, onTabChange }: any) => {
  return (
    <div className="flex gap-4 overflow-x-auto pb-4">
      {tabs.map((tab: string) => (
        <button
          key={tab}
          onClick={() => onTabChange(tab)}
          className={`px-6 py-2 rounded-full whitespace-nowrap transition-colors ${activeTab === tab
              ? "bg-primary text-white font-bold shadow-md"
              : "bg-white text-gray-600 hover:bg-gray-50 border border-gray-200"
            }`}
        >
          {tab}
        </button>
      ))}
    </div>
  );
};
