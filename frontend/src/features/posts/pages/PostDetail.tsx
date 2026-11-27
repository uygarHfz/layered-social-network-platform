import { useParams, useNavigate } from "react-router-dom";
import FeedCard from "../components/FeedCard";
import { ChevronLeftIcon } from "@heroicons/react/24/outline";
import { usePostDetail } from "../hooks/usePostDetail";
import { CommentInput } from "../components/CommentInput";

export default function PostDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { post, loading, addComment, submitting } = usePostDetail(id);

  if (loading)
    return (
      <div className="p-20 text-center animate-pulse font-black text-xs tracking-widest text-base-primary">
        YÜKLENİYOR...
      </div>
    );

  if (!post)
    return (
      <div className="p-20 text-center text-red-500 font-bold">
        Gönderi Bulunamadı.
      </div>
    );

  return (
    <div className="w-full mx-auto border-x border-base-border-subtle min-h-screen bg-base-bg">
      <header className="sticky top-0 z-40 backdrop-blur-xl bg-base-bg/70 px-4 py-3 flex items-center gap-6 border-b border-base-border-subtle">
        <button
          onClick={() => navigate(-1)}
          className="p-2 hover:bg-base-surface-100 rounded-full transition-all text-base-text-100"
        >
          <ChevronLeftIcon className="w-5 h-5 stroke-3" />
        </button>
        <h2 className="text-lg font-black text-base-text-50 tracking-tight italic">
          GÖNDERİ
        </h2>
      </header>

      <article className="border-b border-base-surface-50/20">
        <FeedCard post={post} isDetailView={true} />
      </article>

      {/* 🚀 Artık userInitial göndermeye gerek yok, CommentInput içeriden alıyor */}
      <CommentInput onSubmit={addComment} isSubmitting={submitting} />

      <div className="px-6 py-4 flex items-center gap-3 border-b border-base-border-subtle bg-base-surface-50/5">
        <span className="text-[11px] font-black text-base-text-400 uppercase tracking-[0.2em] italic">
          Yorumlar
        </span>
        <span className="h-1 w-1 rounded-full bg-base-text-400" />
        <span className="text-xs font-black text-base-primary">
          {post.commentCount}
        </span>
      </div>

      <section className="flex flex-col pb-32">
        {post.comments?.map((comment: any) => {
          // 🚀 Yorum yapanın profil resmi URL'i
          const commentProfileImg = comment.profilePicture
            ? `http://localhost:8080${comment.profilePicture}`
            : `https://ui-avatars.com/api/?name=${encodeURIComponent(comment.fullName)}&background=random&color=fff`;

          return (
            <div
              key={comment.id}
              className="p-6 border-b border-base-border-subtle/40 hover:bg-base-surface-50/10 transition-colors group"
            >
              <div className="flex gap-4">
                <img
                  src={commentProfileImg}
                  className="w-10 h-10 rounded-full object-cover border border-base-border-subtle shadow-sm group-hover:border-base-primary transition-colors"
                  alt=""
                />
                <div className="flex flex-col flex-1 gap-1">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-[14px] text-base-text-50 leading-none">
                      {comment.fullName}
                    </span>
                    <span className="text-[11px] text-base-text-400 font-medium">
                      @{comment.username}
                    </span>
                  </div>
                  <p className="text-[14px] text-base-text-100 leading-relaxed mt-1">
                    {comment.content}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
}
