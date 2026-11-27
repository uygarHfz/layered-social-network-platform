import { PlusIcon } from "@heroicons/react/24/outline";
import { usePosts } from "../../features/posts/context/PostContext";
import { useAuth } from "../../features/auth/hooks/useAuth";
import Logo from "../../components/common/Logo";
import { SidebarNav } from "./components/SidebarNav";
import ActionButton from "../../components/common/ActionButton";
import { SidebarCommunities } from "./components/SidebarCommunities";
import { SidebarUserSection } from "./components/SidebarUserSection";

export default function SidebarLeft() {
  const { user } = useAuth();
  const { setIsPostModalOpen } = usePosts();

  return (
    <aside className="h-screen flex flex-col py-4 px-2 sticky top-0 bg-base-bg border-r border-base-border-subtle w-20 xl:w-70 transition-all duration-300">
      <div className="flex justify-center xl:justify-start mb-6">
        <Logo />
      </div>

      <SidebarNav />

      {user && (
        <div className="mt-10 mb-5 px-1 xl:px-2">
          <ActionButton
            onClick={() => setIsPostModalOpen(true)}
            className="flex items-center justify-center xl:justify-start gap-0 xl:gap-3 w-full px-0! xl:px-4!"
          >
            <PlusIcon className="w-5 h-5 shrink-0" />
            <span className="hidden xl:inline uppercase tracking-widest text-[11px] font-black">
              Gönderi Paylaş
            </span>
          </ActionButton>
        </div>
      )}

      <SidebarCommunities />

      <div className="mt-auto pt-4 border-t border-base-border-subtle px-1 xl:px-0">
        <SidebarUserSection />
      </div>
    </aside>
  );
}
