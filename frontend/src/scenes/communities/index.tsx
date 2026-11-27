import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Cog6ToothIcon } from "@heroicons/react/24/outline";
import { useAuth } from "../../features/auth/hooks/useAuth";
import { useCommunity } from "../../features/communities/context/CommunityContext";
import { useCommunityView } from "../../features/communities/hooks/useCommunityView";
import ConfirmModal from "../../components/common/ConfirmModal";
import CreateCommunityModal from "../../features/communities/components/CreateCommunityModal";
import { CommunityHeader } from "../../features/communities/components/CommunityHeader";
import FeedCard from "../../features/posts/components/FeedCard";
import { CommunityMembersList } from "../../features/communities/components/CommunityMemberList";
import { CommunityGrid } from "../../features/communities/components/CommunityGrid";

export default function Communities() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { user, isCommunityAdmin } = useAuth();
  const {
    communities,
    myCommunities,
    loading: mainLoading,
    toggleJoin,
  } = useCommunity();
  const {
    detailedCommunity,
    posts,
    loading: pageLoading,
    fetchContent,
  } = useCommunityView(slug, navigate);

  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [pendingId, setPendingId] = useState<number | null>(null);

  const isJoined = (id: number) => myCommunities.some((c) => c.id === id);
  const isOwner = isCommunityAdmin(detailedCommunity?.ownerUsername);

  if (mainLoading || pageLoading)
    return (
      <div className="p-20 text-center font-black animate-pulse text-[10px] italic text-base-primary uppercase">
        Sistem Senkronize Ediliyor...
      </div>
    );

  return (
    <div className="w-full bg-base-bg min-h-screen border-x border-base-border-subtle">
      <ConfirmModal
        isOpen={isConfirmOpen}
        title={pendingId && isJoined(pendingId) ? "AYRIL" : "KATIL"}
        onConfirm={async () => {
          if (pendingId) {
            await toggleJoin(pendingId);
            await fetchContent();
            setIsConfirmOpen(false);
          }
        }}
        onClose={() => setIsConfirmOpen(false)}
        message="Bu işlemi onaylıyor musunuz?"
      />

      {isCreateModalOpen && (
        <CreateCommunityModal
          isOpen={isCreateModalOpen}
          onClose={() => setIsCreateModalOpen(false)}
        />
      )}

      {slug && detailedCommunity ? (
        <div className="animate-in fade-in duration-300">
          <CommunityHeader
            title={`c/${detailedCommunity.name}`}
            actionText={isJoined(detailedCommunity.id) ? "Ayrıl" : "Katıl"}
            onActionClick={() => {
              setPendingId(detailedCommunity.id);
              setIsConfirmOpen(true);
            }}
          />
          <div className="p-6">
            <div className="flex justify-between items-center pb-6">
              <h3 className="text-xl font-black text-base-text-100">
                Üyeler{" "}
                <span className="text-base-primary">
                  ({detailedCommunity.memberCount})
                </span>
              </h3>
              {isOwner && (
                <button
                  onClick={() => navigate(`/communities/${slug}/admin`)}
                  className="flex items-center gap-2 bg-base-surface-100 px-4 py-2 rounded-full border border-base-border-subtle hover:bg-base-primary hover:text-white transition-all group"
                >
                  <Cog6ToothIcon className="w-4 h-4 group-hover:rotate-90 transition-transform duration-500" />
                  <span className="text-[10px] font-black uppercase">
                    Yönet
                  </span>
                </button>
              )}
            </div>

            <CommunityMembersList
              members={detailedCommunity.members}
              onMemberClick={(uname) => navigate(`/${uname}`)}
            />

            <div className="mt-8 space-y-3">
              <p className="text-[10px] font-black uppercase italic text-base-text-400">
                Son Gönderiler
              </p>
              {posts.length > 0 ? (
                posts.map((p) => <FeedCard key={p.id} post={p} />)
              ) : (
                <p className="text-center text-base-text-50 py-10 opacity-40 italic">
                  Henüz gönderi yok.
                </p>
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="animate-in fade-in">
          <CommunityHeader
            title="Keşfet"
            actionText="Oluştur"
            onActionClick={() => setIsCreateModalOpen(true)}
          />
          <CommunityGrid
            communities={communities}
            isJoinedFn={isJoined}
            onAction={(c) => {
              setPendingId(c.id);
              setIsConfirmOpen(true);
            }}
          />
        </div>
      )}
    </div>
  );
}
