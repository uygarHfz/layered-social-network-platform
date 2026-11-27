import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ChevronLeftIcon, ShieldCheckIcon } from "@heroicons/react/24/outline";
import { useAuth } from "../../auth/hooks/useAuth";
import { useCommunityAdmin } from "../hooks/useCommunityAdmin";
import { toast } from "react-hot-toast";
import ConfirmModal from "../../../components/common/ConfirmModal";
import { AdminUserCard } from "../components/AdminUserCard";

export default function CommunityAdminPanel() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { user: currentUser, isCommunityAdmin } = useAuth();
  const { community, members, bannedUsers, loading, banUser, unbanUser } =
    useCommunityAdmin(slug);

  const [activeTab, setActiveTab] = useState<"members" | "banned">("members");
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [modalConfig, setModalConfig] = useState({
    title: "",
    message: "",
    action: () => {},
  });

  const isOwner = isCommunityAdmin(community?.ownerUsername);

  const openConfirm = (
    title: string,
    message: string,
    action: () => Promise<void>,
  ) => {
    setModalConfig({
      title,
      message,
      action: async () => {
        try {
          await action();
        } catch (e: any) {
          toast.error(e.response?.data || "Hata!");
        }
        setIsConfirmOpen(false);
      },
    });
    setIsConfirmOpen(true);
  };

  if (loading)
    return (
      <div className="p-20 text-center font-black animate-pulse uppercase italic text-base-primary">
        Sistem Hazırlanıyor...
      </div>
    );

  return (
    <div className="w-full bg-base-bg min-h-screen border-x border-base-border-subtle">
      <ConfirmModal
        isOpen={isConfirmOpen}
        title={modalConfig.title}
        message={modalConfig.message}
        onConfirm={modalConfig.action}
        onClose={() => setIsConfirmOpen(false)}
      />

      <div className="p-6 border-b border-base-border-subtle sticky top-0 z-50 bg-base-bg/80 backdrop-blur-md">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 mb-4 text-[10px] font-black uppercase italic text-base-text-400 hover:text-base-primary transition-all"
        >
          <ChevronLeftIcon className="w-4 h-4" /> Geri Dön
        </button>
        <div className="flex items-center gap-3 mb-6">
          <ShieldCheckIcon className="w-8 h-8 text-base-primary" />
          <h1 className="text-xl font-black uppercase italic text-base-text-50">
            Admin: c/{community?.name}
          </h1>
        </div>

        <div className="flex gap-4">
          {["members", "banned"].map((tab: any) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-2 px-2 text-[10px] font-black uppercase italic transition-all ${activeTab === tab ? "border-b-2 border-base-primary text-base-primary" : "text-base-text-500"}`}
            >
              {tab === "members"
                ? `Üyeler (${members.length})`
                : `Uzaklaştırılanlar (${bannedUsers.length})`}
            </button>
          ))}
        </div>
      </div>

      <div className="p-6 space-y-3">
        {activeTab === "members"
          ? members.map((m) => (
              <AdminUserCard
                key={m.id}
                user={m}
                canManage={isOwner && m.username !== currentUser?.username}
                onAction={() =>
                  openConfirm(
                    "UZAKLAŞTIR",
                    `@${m.username} topluluktan uzaklaştırılsın mı?`,
                    () => banUser(m.id),
                  )
                }
              />
            ))
          : bannedUsers.map((u) => (
              <AdminUserCard
                key={u.id}
                user={u}
                isBanned
                canManage
                onAction={() =>
                  openConfirm(
                    "AFFET",
                    `@${u.username} yasağı kaldırılsın mı?`,
                    () => unbanUser(u.username),
                  )
                }
              />
            ))}
      </div>
    </div>
  );
}
