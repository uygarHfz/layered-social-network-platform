export const CommunityMembersList = ({
  members,
  onMemberClick,
}: {
  members: any[];
  onMemberClick: (username: string) => void;
}) => {
  const handleImgError = (e: any, username: string) => {
    e.target.onerror = null;
    e.target.src = `https://api.dicebear.com/7.x/avataaars/svg?seed=${username}`;
  };

  return (
    <div className="flex items-center gap-6 overflow-x-auto pb-4 px-2 scrollbar-hide">
      {members?.map((m) => (
        <div
          key={m.id}
          className="flex flex-col items-center gap-3 shrink-0 group cursor-pointer"
          onClick={() => onMemberClick(m.username)}
        >
          <div className="relative p-[2px] rounded-2xl border-2 border-transparent group-hover:border-base-primary transition-all duration-300">
            <img
              src={
                m.profilePicture ||
                `https://api.dicebear.com/7.x/avataaars/svg?seed=${m.username}`
              }
              onError={(e) => handleImgError(e, m.username)}
              className="w-14 h-14 rounded-2xl object-cover border border-base-border-subtle bg-base-surface-100"
            />
          </div>
          <span className="text-[10px] font-bold text-base-text-400 group-hover:text-base-text-50 lowercase tracking-tight">
            @{m.username}
          </span>
        </div>
      ))}
    </div>
  );
};
