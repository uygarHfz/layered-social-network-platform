import { NoSymbolIcon, ArrowPathIcon } from "@heroicons/react/24/outline";

interface AdminUserCardProps {
  user: any;
  isBanned?: boolean;
  canManage?: boolean;
  onAction: () => void;
}

export const AdminUserCard = ({
  user,
  isBanned,
  canManage,
  onAction,
}: AdminUserCardProps) => {
  const handleImgError = (e: any) => {
    e.target.src = `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.username}`;
  };

  return (
    <div
      className={`flex items-center justify-between p-4 rounded-[24px] border transition-all ${
        isBanned
          ? "bg-red-500/5 border-red-500/10"
          : "bg-base-surface-100 border-base-border-subtle"
      }`}
    >
      <div
        className={`flex items-center gap-4 ${isBanned ? "opacity-70" : ""}`}
      >
        <img
          src={
            user.profilePicture ||
            `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.username}`
          }
          onError={handleImgError}
          className={`w-12 h-12 rounded-[18px] object-cover border border-base-border-subtle ${isBanned ? "grayscale" : ""}`}
        />
        <div>
          <p
            className={`text-sm font-black italic ${isBanned ? "text-red-500" : "text-base-text-50"}`}
          >
            @{user.username}
          </p>
          <p className="text-[10px] text-base-text-500 font-bold uppercase">
            {isBanned ? "Uzaklaştırıldı" : user.fullName}
          </p>
        </div>
      </div>

      {canManage && (
        <button
          onClick={onAction}
          className={`p-2.5 rounded-xl transition-all shadow-sm ${
            isBanned
              ? "bg-green-500 text-white hover:bg-green-600"
              : "bg-base-bg text-red-500 border border-red-500/20 hover:bg-red-500 hover:text-white"
          }`}
        >
          {isBanned ? (
            <ArrowPathIcon className="w-5 h-5" />
          ) : (
            <NoSymbolIcon className="w-5 h-5" />
          )}
        </button>
      )}
    </div>
  );
};
