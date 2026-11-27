import { useState, useMemo } from "react";
import { useCommunity } from "../../communities/context/CommunityContext";
import {
  ChatBubbleOvalLeftIcon,
  EllipsisHorizontalIcon,
  BookmarkIcon,
  HeartIcon,
  TrashIcon,
  FlagIcon,
} from "@heroicons/react/24/outline";
import {
  BookmarkIcon as BookmarkSolid,
  HeartIcon as HeartSolid,
} from "@heroicons/react/24/solid";
import { useLike } from "../hooks/useLike";
import { useBookmark } from "../hooks/useBookmark";
import { useAuth } from "../../../features/auth/hooks/useAuth";
import { formatRelativeTime } from "../../../utils/formatDate";
import { useNavigate } from "react-router-dom";
import { ReportModal } from "../../../components/ReportModal";
import { usePosts } from "../context/PostContext";
import { useReport } from "../hooks/useReport";
import { Link } from "react-router-dom";

function FeedCard({
  post,
  isDetailView = false,
}: {
  post: any;
  isDetailView?: boolean;
}) {
  const [showMenu, setShowMenu] = useState(false);
  const navigate = useNavigate();
  const { user, isAdmin, isCommunityAdmin } = useAuth();
  const { myCommunities, toggleJoin } = useCommunity();
  const { isSaved, toggleSave } = useBookmark(post.saved);
  const { isLiked, likeCount, isLoading, handleToggleLike } = useLike(
    post.id,
    post.liked,
    post.likeCount || 0,
  );
  const { deletePost } = usePosts();

  const { isReportModalOpen, setIsReportModalOpen, handleReportSubmit } =
    useReport(post.id);

  const permissions = useMemo(() => {
    const isOwner = Number(user?.id) === Number(post.userId);
    const canDelete =
      isOwner || isAdmin || isCommunityAdmin(post.communityOwnerId);

    return { isOwner, canDelete };
  }, [user, isAdmin, isCommunityAdmin, post.userId, post.communityOwnerId]);

  const handleCardClick = () => {
    if (!isDetailView) navigate(`/post/${post.id}`);
  };

  if (!post || (!post.fullName && !post.content)) return null;

  const displayName = post.fullName || "Anonim Kullanıcı";
  const username = post.username || "kullanici";
  const content = post.content || "";
  const isJoined = post.communityId
    ? myCommunities.some((c) => c.id === post.communityId)
    : false;

  // 🚀 URL Yapılandırmaları
  const postImageUrl = post.mediaUrl
    ? `http://localhost:8080${post.mediaUrl}`
    : null;
  const profileImageUrl = post.profilePicture
    ? `http://localhost:8080${post.profilePicture}`
    : null;

  return (
    <div
      onClick={handleCardClick}
      className="bg-base-bg border-y border-base-border-subtle hover:bg-base-surface-50/30 transition-all p-4 group/card cursor-pointer flex flex-col gap-3 relative"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs">
          {/* 🚀 DİNAMİK AVATAR: Resim varsa göster, yoksa baş harf */}
          <div className="w-8 h-8 rounded-full bg-base-primary flex items-center justify-center overflow-hidden border border-base-border-subtle shrink-0">
            {profileImageUrl ? (
              <img
                src={profileImageUrl}
                alt={displayName}
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="text-[12px] text-base-text-900 font-black italic">
                {displayName[0].toUpperCase()}
              </span>
            )}
          </div>

          <div className="flex items-center gap-1 overflow-hidden">
            {post.communityName && (
              <>
                <span className="font-black text-base-text-50 hover:underline truncate">
                  n/{post.communityName}
                </span>
                <span className="text-base-text-400 font-medium">•</span>
              </>
            )}

            <Link
              to={`/${username}`}
              onClick={(e) => e.stopPropagation()}
              className="text-base-text-400 hover:text-base-primary hover:underline transition-colors font-bold truncate"
            >
              u/{username}
            </Link>

            <span className="text-base-text-400 font-medium">•</span>

            <span className="text-base-text-400 whitespace-nowrap">
              {formatRelativeTime(post.createdAt)}
            </span>
          </div>
        </div>

        {/* Katıl Butonu ve Menü */}
        <div className="flex items-center gap-2 relative">
          {!isJoined && post.communityId && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                toggleJoin(post.communityId!);
              }}
              className="bg-base-primary text-base-text-900 px-4 py-1.5 rounded-full font-black text-[10px] hover:scale-105 active:scale-95 transition-all shadow-sm"
            >
              KATIL
            </button>
          )}

          <div className="relative">
            <button
              onClick={(e) => {
                e.stopPropagation();
                setShowMenu(!showMenu);
              }}
              className="text-base-text-400 hover:bg-base-surface-100 p-2 rounded-xl transition-colors"
            >
              <EllipsisHorizontalIcon className="w-5 h-5" />
            </button>

            {showMenu && (
              <>
                <div
                  className="fixed inset-0 z-10"
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowMenu(false);
                  }}
                ></div>
                <div className="absolute right-0 mt-2 w-48 bg-base-surface-50 border border-base-border-subtle rounded-2xl shadow-2xl z-20 overflow-hidden animate-in fade-in zoom-in-95 duration-100">
                  {permissions.canDelete && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        deletePost(post.id);
                        setShowMenu(false);
                      }}
                      className="w-full flex items-center gap-3 px-4 py-3 text-sm text-red-500 hover:bg-red-500/10 transition-colors font-bold border-b border-base-border-subtle"
                    >
                      <TrashIcon className="w-4 h-4" />
                      Gönderiyi Sil
                    </button>
                  )}
                  {!permissions.isOwner && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setIsReportModalOpen(true);
                        setShowMenu(false);
                      }}
                      className="w-full flex items-center gap-3 px-4 py-3 text-sm text-base-text-100 hover:bg-base-surface-100 transition-colors font-bold"
                    >
                      <FlagIcon className="w-4 h-4" />
                      Raporla
                    </button>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* İçerik Metni */}
      <div className="text-[15px] font-medium text-base-text-50 leading-relaxed px-1">
        {content}
      </div>

      {/* Gönderi Görseli */}
      {postImageUrl && (
        <div className="relative mt-1 rounded-[24px] overflow-hidden border border-base-border-subtle bg-base-surface-100">
          <img
            src={postImageUrl}
            alt="Post content"
            className="w-full h-auto max-h-[512px] object-cover hover:scale-[1.01] transition-transform duration-500"
            loading="lazy"
          />
        </div>
      )}

      {/* Etkileşim Butonları */}
      <div className="flex items-center gap-2 mt-1 px-1">
        <div className="flex items-center bg-base-surface-100 rounded-full p-1 border border-base-border-subtle">
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleToggleLike();
            }}
            disabled={isLoading}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-full transition-all group/like ${isLiked ? "text-red-500 bg-red-500/10" : "hover:bg-base-surface-200 text-base-text-400"}`}
          >
            {isLiked ? (
              <HeartSolid className="w-4 h-4 animate-in zoom-in duration-200" />
            ) : (
              <HeartIcon className="w-4 h-4" />
            )}
            <span className="text-xs font-black italic">{likeCount}</span>
          </button>

          <div className="w-[1px] h-4 bg-base-border-subtle mx-1" />

          <div className="flex items-center gap-2 px-3 py-1.5 text-base-text-400 hover:text-base-text-50 transition-colors cursor-pointer group/comment">
            <ChatBubbleOvalLeftIcon className="w-4 h-4" />
            <span className="text-xs font-black italic">
              {post.commentCount || 0}
            </span>
          </div>
        </div>

        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleSave(post.id);
          }}
          className="flex items-center justify-center w-9 h-9 hover:bg-base-surface-100 rounded-full transition-all ml-auto border border-base-border-subtle group/save"
        >
          {isSaved ? (
            <BookmarkSolid className="w-4 h-4 text-base-primary" />
          ) : (
            <BookmarkIcon className="w-4 h-4 text-base-text-400 group-hover/save:text-base-primary" />
          )}
        </button>
      </div>

      <ReportModal
        isOpen={isReportModalOpen}
        onClose={() => setIsReportModalOpen(false)}
        onSubmit={handleReportSubmit}
      />
    </div>
  );
}

export default FeedCard;
