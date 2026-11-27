export const ProfileTabs = ({
  activeTab,
  setActiveTab,
}: {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}) => {
  const tabs = ["Gönderiler", "Yanıtlar", "Medya", "Beğeniler"];
  return (
    <div className="flex border-b border-base-border-subtle/50 mt-4">
      {tabs.map((tab) => (
        <button
          key={tab}
          onClick={() => setActiveTab(tab)}
          className={`flex-1 text-center py-4 hover:bg-base-surface-50/50 transition-all cursor-pointer relative font-black text-sm tracking-tight
            ${activeTab === tab ? "text-base-text-50" : "text-base-text-400 hover:text-base-text-200"}`}
        >
          <span>{tab}</span>
          {activeTab === tab && (
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-16 h-0.5 bg-base-primary rounded-full" />
          )}
        </button>
      ))}
    </div>
  );
};
