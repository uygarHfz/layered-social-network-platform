import { useCommunity } from "../../features/communities/context/CommunityContext";
import FeedList from "../../features/posts/components/FeedList";

function Feed() {
  const { activeCommunity, loading } = useCommunity();
  return (
    <main className="w-full min-h-screen bg-base-bg max-w-2xl mx-auto border-x border-base-border-subtle/30">
      <div className="flex items-center z-10 sticky top-0 bg-base-bg gap-3 p-4 border-b border-base-border-subtle">
        <h1 className="text-xl font-black text-base-text-50">
          {activeCommunity ? `n/${activeCommunity.name}` : "Anasayfa"}
        </h1>
      </div>
      <FeedList />
    </main>
  );
}

export default Feed;
