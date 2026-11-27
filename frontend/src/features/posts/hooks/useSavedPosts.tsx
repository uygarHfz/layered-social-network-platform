import { useState, useEffect } from "react";
import { postService } from "../api/postsService";
import type { PostResponse } from "../types/post";

export const useSavedPosts = () => {
  const [posts, setPosts] = useState<PostResponse[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchSavedPosts = async () => {
    try {
      setLoading(true);
      const data = await postService.getSavedPosts();
      setPosts(data);
    } catch (error) {
      console.error("Kaydedilenler yüklenirken hata:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSavedPosts();
  }, []);

  return { posts, setPosts, loading, refresh: fetchSavedPosts };
};
