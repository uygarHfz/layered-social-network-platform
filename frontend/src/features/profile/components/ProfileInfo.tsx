import { CalendarIcon } from "@heroicons/react/24/outline";

interface ProfileInfoProps {
  user: any;
  joinDate: string;
}

export const ProfileInfo = ({ user, joinDate }: ProfileInfoProps) => (
  <div className="px-4 pt-6 pb-3">
    <div className="mb-1">
      <h1 className="text-2xl sm:text-3xl font-black tracking-tighter text-base-text-50">
        {user.fullName}
      </h1>
      <p className="text-base-text-400 text-sm font-medium">@{user.username}</p>
    </div>
    <div className="mt-4 text-[15px] leading-relaxed text-base-text-100 max-w-lg">
      {user.bio || "Henüz bir biyografi eklenmemiş."}
    </div>
    <div className="flex flex-wrap items-center gap-4 mt-4 text-sm text-base-text-400">
      <div className="flex items-center gap-1.5">
        <CalendarIcon className="w-4 h-4 opacity-70" />
        <span>{joinDate} tarihinde katıldı</span>
      </div>
    </div>
  </div>
);
