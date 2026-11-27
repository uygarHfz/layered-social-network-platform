import { UserGroupIcon, PlusIcon } from "@heroicons/react/24/outline";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../../features/auth/hooks/useAuth";
import { useCommunity } from "../../../features/communities/context/CommunityContext";

export const SidebarCommunities = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { myCommunities, setIsCreateModalOpen } = useCommunity();

  return (
    <div className="flex-1 overflow-y-auto custom-scrollbar flex flex-col gap-1 mt-4">
      <div className="flex items-center px-4 mb-3">
        <UserGroupIcon className="w-5 h-5 text-base-primary shrink-0" />
        <p className="text-[10px] hidden xl:inline font-black text-base-text-400 uppercase tracking-widest ml-2">
          Topluluklarım
        </p>
      </div>

      <div className="flex flex-col gap-1 px-2">
        {user &&
          myCommunities.map((community) => {
            const isActive =
              window.location.pathname === `/communities/${community.slug}`;

            return (
              <button
                key={community.id}
                onClick={() => navigate(`/communities/${community.slug}`)}
                className={`flex items-center gap-3 p-2.5 rounded-xl transition-all w-full group ${
                  isActive
                    ? "bg-base-primary-soft/30 text-base-primary"
                    : "hover:bg-base-surface-50 text-base-text-100"
                }`}
              >
                <div className="w-6 h-6 shrink-0 rounded-full bg-base-surface-200 flex items-center justify-center text-[10px] font-black border border-base-border-subtle">
                  {community.name[0].toUpperCase()}
                </div>
                <span className="text-sm font-medium truncate hidden xl:block lowercase">
                  {community.name}
                </span>
              </button>
            );
          })}

        {user && (
          <button
            onClick={() => setIsCreateModalOpen(true)}
            className="mt-2 py-2 border border-dashed border-base-border-subtle rounded-xl text-[9px] font-black text-base-text-400 hover:border-base-primary transition-all flex items-center justify-center gap-2 uppercase"
          >
            <PlusIcon className="w-3 h-3" /> Oluştur
          </button>
        )}
      </div>
    </div>
  );
};
