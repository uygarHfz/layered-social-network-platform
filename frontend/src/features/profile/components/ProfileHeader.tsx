import { useNavigate } from "react-router-dom";
import { ChevronLeftIcon } from "@heroicons/react/24/outline";

export const ProfileHeader = ({ fullName }: { fullName: string }) => {
  const navigate = useNavigate();
  return (
    <div className="sticky top-0 z-20 backdrop-blur-md bg-base-glass px-4 py-1.5 flex items-center gap-8 border-b border-base-border-subtle/50">
      <button
        onClick={() => navigate(-1)}
        className="p-2 hover:bg-base-surface-200 rounded-full transition-all group cursor-pointer"
      >
        <ChevronLeftIcon className="w-5 h-5 text-base-text-100 group-hover:text-base-primary" />
      </button>
      <div>
        <h2 className="text-lg font-bold text-base-text-50">{fullName}</h2>
      </div>
    </div>
  );
};
