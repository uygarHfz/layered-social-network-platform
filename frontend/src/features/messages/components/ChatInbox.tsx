export const ChatInbox = ({
  inbox,
  activeChatId,
  onSelect,
}: {
  inbox: any[];
  activeChatId?: number;
  onSelect: (chat: any) => void;
}) => {
  const handleImgError = (e: any, username: string) => {
    e.target.onerror = null;
    e.target.src = `https://api.dicebear.com/7.x/avataaars/svg?seed=${username}`;
  };

  const getFullImageUrl = (path: string) => {
    if (!path) return null;
    if (path.startsWith("http")) return path;
    const cleanPath = path.startsWith("/") ? path.substring(1) : path;
    return `http://localhost:8080/${cleanPath}`;
  };

  return (
    <div className="pt-10 pb-2 px-8 border-b border-base-border-subtle bg-base-bg/80 backdrop-blur-xl sticky top-0 z-10">
      <h2 className="font-black text-base-text-50 text-lg tracking-tighter mb-4 italic uppercase">
        Kişiler
      </h2>
      <div className="flex space-x-8 overflow-x-auto custom-scrollbar pb-4">
        {inbox.map((chat) => {
          const profileImg = getFullImageUrl(chat.profilePicture);

          return (
            <div
              key={chat.userId}
              onClick={() => onSelect(chat)}
              className="flex flex-col items-center space-y-3 cursor-pointer shrink-0 group"
            >
              <div
                className={`relative rounded-full  transition-all duration-500 ${
                  activeChatId === chat.userId
                    ? "bg-base-primary scale-110 shadow-[0_0_15px_rgba(var(--primary-rgb),0.3)]"
                    : "bg-transparent border border-base-border-subtle opacity-40 group-hover:opacity-100"
                }`}
              >
                <img
                  src={
                    profileImg ||
                    `https://api.dicebear.com/7.x/avataaars/svg?seed=${chat.username || "user"}`
                  }
                  onError={(e) => handleImgError(e, chat.username || "user")}
                  className="w-10 h-10 rounded-full object-cover border-2 border-base-bg bg-base-surface-200"
                  alt={chat.username}
                />
              </div>
              <span
                className={`text-[10px] font-black tracking-tight ${
                  activeChatId === chat.userId
                    ? "text-base-primary"
                    : "text-base-text-500"
                }`}
              >
                {chat.username || chat.fullName?.split(" ")[0]}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
