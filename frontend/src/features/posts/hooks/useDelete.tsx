import { useState } from "react";
import { postService } from "../api/postsService";

export const useDelete = () => {
  const [posts, setPosts] = useState<any[]>([]);
  const [isDeleting, setIsDeleting] = useState(false);

  const deletePost = async (postId: number | string) => {
    if (!window.confirm("Bu gönderiyi silmek istediğine emin misin?")) return;

    setIsDeleting(true);
    try {
      await postService.deletePost(postId);

      setPosts((prev) => prev.filter((post) => post.id !== postId));

      alert("Gönderi başarıyla silindi.");
    } catch (error) {
      console.error("Silme işlemi başarısız:", error);
      alert("Gönderi silinirken bir hata oluştu.");
    } finally {
      setIsDeleting(false);
    }
  };

  return {
    posts,
    setPosts,
    deletePost,
    isDeleting,
  };
};
