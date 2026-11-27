import { BookmarkIcon } from "@heroicons/react/24/outline";
import { useSavedPosts } from "../../features/posts/hooks/useSavedPosts";
import { PostSkeleton } from "../../features/posts/components/PostSkeleton";
import FeedCard from "../../features/posts/components/FeedCard";

export default function SavedPosts() {
  const { posts, loading } = useSavedPosts();

  if (loading) {
    return (
      <div className="flex flex-col w-full">
        {Array.from({ length: 5 }).map((_, i) => (
          <PostSkeleton key={i} />
        ))}
      </div>
    );
  }

  return (
    <div className="flex flex-col">
      <div className="flex items-center sticky top-0 bg-base-bg gap-3 p-4 border-b border-base-border-subtle">
        <h1 className="text-xl font-black text-base-text-50">Kaydedilenler</h1>
      </div>

      {posts.length > 0 ? (
        <div className="flex flex-col">
          {posts.map((post) => (
            <FeedCard key={post.id} post={post} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
          <div className="bg-base-surface-100 p-6 rounded-full mb-4">
            <BookmarkIcon className="w-12 h-12 text-base-text-400 opacity-20" />
          </div>
          <h2 className="text-lg font-bold text-base-text-50">
            Henüz bir şey kaydetmedin
          </h2>
          <p className="text-sm text-base-text-400 mt-2 max-w-75">
            Beğendiğin gönderileri daha sonra kolayca bulmak için kaydet
            butonunu kullanabilirsin.
          </p>
        </div>
      )}
    </div>
  );
}
