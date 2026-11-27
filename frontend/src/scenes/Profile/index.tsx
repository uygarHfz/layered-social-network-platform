import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAuth } from "../../features/auth/hooks/useAuth";
import ActionButton from "../../components/common/ActionButton";
import { formatJoinDate } from "../../utils/formatDate";
import { ProfileHeader } from "../../features/profile/components/ProfileHeader";
import { ProfileHero } from "../../features/profile/components/ProfileHero";
import { ProfileInfo } from "../../features/profile/components/ProfileInfo";
import { ProfileTabs } from "../../features/profile/components/ProfileTabs";
import { ProfileSkeleton } from "../../features/profile/components/ProfileSkeleton";
import { EditProfileModal } from "../../features/profile/components/EditProfileModal";
import { ProfileFeed } from "../../features/profile/components/ProfileFeed";
import { useProfile } from "../../features/profile/hooks/useProfile";
import { PROFILE_TABS } from "../../features/profile/constants/profileTabs";
import { TrashIcon } from "@heroicons/react/24/outline";
import { usePanelData } from "../../features/panel/hooks/usePanel";
import ConfirmModal from "../../components/common/ConfirmModal";

function Profile() {
  const { username } = useParams();
  const navigate = useNavigate();
  const { user: currentUser, isAdmin } = useAuth();

  const [activeTab, setActiveTab] = useState(PROFILE_TABS.POSTS);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isBanModalOpen, setIsBanModalOpen] = useState(false);

  const { handleBanUser } = usePanelData();

  const { profileUser, posts, loading } = useProfile(username, activeTab);

  if (loading) return <ProfileSkeleton />;
  if (!profileUser)
    return (
      <div className="text-center py-20 text-base-text-400 font-black italic uppercase tracking-tighter">
        Kullanıcı bulunamadı.
      </div>
    );

  const isOwnProfile = currentUser?.username === profileUser.username;

  const executeBan = async () => {
    try {
      await handleBanUser(profileUser.id);
      navigate("/");
    } catch (err) {
      console.error("Banlama hatası:", err);
    }
  };

  return (
    <div className="w-full mx-auto border-x border-base-border-subtle min-h-screen pb-20 bg-base-bg">
      <ProfileHeader fullName={profileUser.fullName} />

      <ConfirmModal
        isOpen={isBanModalOpen}
        title="HESABI KALICI OLARAK UZAKLAŞTIR"
        message={`${profileUser.username} kullanıcısının tüm verileri (postlar, beğeniler, topluluklar) kalıcı olarak temizlenecek. Bu işlem geri alınamaz!`}
        onConfirm={executeBan}
        onClose={() => setIsBanModalOpen(false)}
      />

      <ProfileHero
        profilePicture={profileUser.profilePicture ?? ""}
        fullName={profileUser.fullName}
      />

      <div className="flex justify-end px-4 pt-3 gap-2">
        {isAdmin && !isOwnProfile && (
          <button
            onClick={() => setIsBanModalOpen(true)}
            className="flex items-center gap-2 bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white px-5 py-2.5 rounded-full text-[10px] font-black transition-all border border-red-500/20 uppercase tracking-widest group"
          >
            <TrashIcon className="w-4 h-4 transition-transform group-hover:rotate-12 text-red-500 group-hover:text-white" />
            SİSTEMDEN YASAKLA
          </button>
        )}

        {isOwnProfile ? (
          <ActionButton
            variant="outline"
            className="font-black px-4 py-2 rounded-full text-xs italic tracking-tight uppercase"
            onClick={() => setIsModalOpen(true)}
          >
            PROFİLİ DÜZENLE
          </ActionButton>
        ) : (
          <ActionButton
            className="font-black px-6 py-2 rounded-full text-xs italic tracking-tighter uppercase"
            onClick={() =>
              navigate("/messages", {
                state: {
                  selectedUser: {
                    userId: profileUser.id,
                    username: profileUser.username,
                    fullName: profileUser.fullName,
                    profilePicture: profileUser.profilePicture,
                  },
                },
              })
            }
          >
            MESAJ YOLLA
          </ActionButton>
        )}
      </div>

      <ProfileInfo
        user={profileUser}
        joinDate={formatJoinDate(profileUser.createdAt)}
      />

      <ProfileTabs activeTab={activeTab} setActiveTab={setActiveTab} />

      <ProfileFeed posts={posts} loading={loading} activeTab={activeTab} />

      {isOwnProfile && (
        <EditProfileModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          user={profileUser}
        />
      )}
    </div>
  );
}

export default Profile;
