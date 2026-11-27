interface CommunityCardProps {
  community: any;
  isJoined: boolean;
  onAction: (community: any) => void;
}

export const CommunityCard = ({
  community,
  isJoined,
  onAction,
}: CommunityCardProps) => (
  <div className="bg-base-surface-100/40 border border-base-border-subtle rounded-3xl overflow-hidden hover:border-base-primary/50 transition-all group">
    <div className="h-20 w-full relative bg-base-info/10">
      {community.banner && (
        <img
          src={community.banner}
          className="w-full h-full object-cover opacity-60"
          alt=""
        />
      )}
    </div>
    <div className="p-4 pt-0 -mt-8 flex flex-col relative z-10">
      <div className="flex justify-between items-end mb-2">
        <div className="w-14 h-14 rounded-xl border-4 border-base-bg bg-base-surface-200 overflow-hidden flex items-center justify-center shadow-lg">
          {community.icon ? (
            <img
              src={community.icon}
              className="w-full h-full object-cover"
              alt=""
            />
          ) : (
            <span className="text-xl font-black text-base-primary uppercase">
              {community.name[0]}
            </span>
          )}
        </div>
        <button
          onClick={() => onAction(community)}
          className={`px-4 py-1.5 rounded-full text-xs font-black transition-all cursor-pointer active:scale-95 ${
            isJoined
              ? "bg-base-surface-200 text-base-text-200"
              : "bg-base-text-50 text-base-bg"
          }`}
        >
          {isJoined ? "AYRIL" : "KATIL"}
        </button>
      </div>
      <h4 className="font-bold text-base-text-50 truncate">{community.name}</h4>
      <p className="text-[13px] text-base-text-400 line-clamp-2 mt-1 min-h-9.5">
        {community.description || "Açıklama yok."}
      </p>
      <div className="mt-3 text-[11px] font-bold text-base-text-500 uppercase tracking-wider">
        {(community.memberCount || 0).toLocaleString()} Üye
      </div>
    </div>
  </div>
);
