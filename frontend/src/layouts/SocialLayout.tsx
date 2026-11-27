import { Outlet } from "react-router-dom";
import AuthModal from "../features/auth/components/AuthModal";
import CreateCommunityModal from "../features/communities/components/CreateCommunityModal";
import { useCommunity } from "../features/communities/context/CommunityContext";
import CreatePostModal from "../features/posts/components/CreatePostModal";

import SidebarLeft from "../modules/sidebar/SidebarLeft";
import { Toaster } from "react-hot-toast";
import RightSidebar from "../modules/sidebar/RightSideBar";

export default function SocialLayout() {
  const { isCreateModalOpen, setIsCreateModalOpen } = useCommunity();

  return (
    <div className="flex justify-center min-h-screen bg-base-bg mx-auto max-w-400">
      <div className="w-20 xl:w-70 sticky top-0 h-screen z-40">
        <SidebarLeft />
      </div>

      <main className="flex-1 max-w-2xl border-x border-base-border-subtle min-h-screen bg-base-bg">
        <Outlet />
      </main>

      <div className="hidden lg:block w-80 sticky top-0 h-screen px-4 z-40">
        <RightSidebar />
      </div>

      <AuthModal />
      <CreateCommunityModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
      />
      <CreatePostModal />
      <Toaster
        position="top-center"
        reverseOrder={false}
        toastOptions={{
          className: "font-bold text-sm",
        }}
      />
    </div>
  );
}
