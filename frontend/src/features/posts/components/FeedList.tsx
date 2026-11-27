import { useCommunity } from "../../communities/context/CommunityContext";
import FeedCard from "../../posts/components/FeedCard";
import { useFeed } from "../hooks/useFeed";
import { PostSkeleton } from "./PostSkeleton";

export default function FeedList() {
  const { activeCommunity } = useCommunity();
  const { posts, loading } = useFeed(activeCommunity?.id);

  if (loading && posts.length === 0) {
    return (
      <div className="flex flex-col w-full">
        {Array.from({ length: 10 }).map((_, i) => (
          <PostSkeleton key={i} />
        ))}
      </div>
    );
  }

  return (
    <div className="flex flex-col">
      {posts.length > 0 ? (
        posts.map((post) => <FeedCard key={post.id} post={post} />)
      ) : !loading ? (
        <div className="p-20 text-center text-base-text-400 italic font-medium">
          Henüz post yok. İlk postu sen at!
        </div>
      ) : null}
    </div>
  );
}
