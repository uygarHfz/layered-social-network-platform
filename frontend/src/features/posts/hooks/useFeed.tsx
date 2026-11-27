import { useEffect } from "react";
import { usePosts } from "./usePosts";

export const useFeed = (communityId?: number) => {
  const { posts, loading, refreshPosts } = usePosts();

  useEffect(() => {
    refreshPosts(communityId);
  }, [communityId]);
  return { posts, loading };
};
