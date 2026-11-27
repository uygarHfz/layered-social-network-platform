import { useEffect, useState } from "react";
import { postService } from "../api/postsService";

export function useLike(
  postId: number,
  initialIsLiked: boolean = false,
  initialLikeCount: number = 0,
) {
  const [isLiked, setIsLiked] = useState<boolean>(initialIsLiked);
  const [likeCount, setLikeCount] = useState<number>(initialLikeCount);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setIsLiked(initialIsLiked);
    setLikeCount(initialLikeCount);
  }, [initialIsLiked, initialLikeCount, postId]);

  const handleToggleLike = async (e?: React.MouseEvent) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }

    if (isLoading) return;

    const wasLiked = isLiked;
    const prevCount = likeCount;

    setIsLiked(!wasLiked);
    setLikeCount((prev) => (wasLiked ? prev - 1 : prev + 1));

    setIsLoading(true);

    try {
      await postService.toggleLike(postId);
    } catch (err) {
      console.error("Hata:", err);
      setIsLiked(wasLiked);
      setLikeCount(prevCount);
    } finally {
      setIsLoading(false);
    }
  };

  return { isLiked, likeCount, isLoading, handleToggleLike };
}
