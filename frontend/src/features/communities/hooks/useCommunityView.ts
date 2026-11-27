import { useState, useEffect, useCallback } from "react";
import { toast } from "react-hot-toast";
import { communityService } from "../api/communityService";
import { postService } from "../../posts/api/postsService";

export const useCommunityView = (slug: string | undefined, navigate: any) => {
  const [detailedCommunity, setDetailedCommunity] = useState<any>(null);
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchContent = useCallback(async () => {
    if (!slug) return;
    setLoading(true);
    try {
      const communityData = await communityService.getCommunityBySlug(slug);
      setDetailedCommunity(communityData);
      const postsData = await postService.getPostsByCommunity(communityData.id);
      setPosts(postsData);
    } catch (err: any) {
      if (err.response?.status === 403) {
        toast.error(
          "Bu topluluktan uzaklaştırıldığınız için içeriği göremezsiniz! 🚫",
        );
        navigate("/communities");
      }
    } finally {
      setLoading(false);
    }
  }, [slug, navigate]);

  useEffect(() => {
    fetchContent();
  }, [fetchContent]);

  return { detailedCommunity, posts, loading, fetchContent };
};
