import { useState, useEffect } from "react";
import { postService } from "../api/postsService";

export const useBookmark = (initialIsSaved: boolean) => {
  const [isSaved, setIsSaved] = useState(initialIsSaved);

  useEffect(() => {
    setIsSaved(initialIsSaved);
  }, [initialIsSaved]);

  const toggleSave = async (
    postId: number,
    onComplete?: (newState: boolean) => void,
  ) => {
    const nextState = !isSaved;

    setIsSaved(nextState);

    try {
      await postService.toggleSave(postId);
      if (onComplete) onComplete(nextState);
    } catch (error) {
      setIsSaved(!nextState);
      console.error("Kaydetme hatası:", error);
    }
  };

  return { isSaved, toggleSave };
};
