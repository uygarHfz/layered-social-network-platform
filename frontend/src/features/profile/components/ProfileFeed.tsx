import FeedCard from "../../posts/components/FeedCard";
import { PROFILE_TABS } from "../constants/profileTabs";

interface ProfileFeedProps {
  posts: any[];
  loading: boolean;
  activeTab: string;
}

export function ProfileFeed({ posts, loading, activeTab }: ProfileFeedProps) {
  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-base-primary"></div>
      </div>
    );
  }

  if (posts.length === 0) {
    return (
      <div className="py-24 text-center flex flex-col items-center max-w-sm mx-auto px-6">
        <h3 className="text-3xl font-black mb-3 tracking-tighter text-base-text-50">
          {activeTab} henüz yok
        </h3>
        <p className="text-base-text-400 text-sm font-medium leading-relaxed">
          {activeTab === PROFILE_TABS.POSTS
            ? "Paylaşmaya başladığında burada listelenecek."
            : "Beğendiğin gönderiler burada listelenecek."}
        </p>
      </div>
    );
  }

  return (
    <div className="mt-2">
      {posts.map((post) => (
        <FeedCard key={post.id} post={post} />
      ))}
    </div>
  );
}
