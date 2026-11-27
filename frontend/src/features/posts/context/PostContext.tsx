import { createContext, useContext, useState, type ReactNode } from "react";
import { postService } from "../api/postsService";
import type { PostResponse } from "../types/post";

interface PostContextType {
  posts: PostResponse[];
  loading: boolean;
  addPost: (post: PostResponse) => void;
  deletePost: (postId: number) => Promise<void>;
  refreshPosts: (communityId?: number) => Promise<void>;
  updatePostLike: (postId: number, isLiked: boolean, likeCount: number) => void;
  isPostModalOpen: boolean;
  setIsPostModalOpen: (open: boolean) => void;
}

export const PostContext = createContext<PostContextType | undefined>(
  undefined,
);

export function PostProvider({ children }: { children: ReactNode }) {
  const [posts, setPosts] = useState<PostResponse[]>([]);
  const [loading, setLoading] = useState(false);
  const [isPostModalOpen, setIsPostModalOpen] = useState(false);

  const addPost = (post: PostResponse) => {
    setPosts((prev) => [post, ...prev]);
  };

  const deletePost = async (postId: number) => {
    if (!window.confirm("Bu gönderiyi silmek istediğine emin misin?")) return;

    try {
      await postService.deletePost(postId);

      setPosts((prev) => prev.filter((post) => post.id !== postId));

      console.log(`${postId} ID'li post başarıyla silindi.`);
    } catch (err) {
      console.error("Post silinirken hata oluştu:", err);
      alert("Silme işlemi başarısız oldu.");
    }
  };

  const refreshPosts = async (communityId?: number) => {
    try {
      setLoading(true);
      const data = communityId
        ? await postService.getPostsByCommunity(communityId)
        : await postService.getAllPosts();
      setPosts(data);
    } catch (err) {
      console.error("Postlar yenilenirken hata:", err);
    } finally {
      setLoading(false);
    }
  };

  const updatePostLike = (
    postId: number,
    isLiked: boolean,
    likeCount: number,
  ) => {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === postId ? { ...post, isLiked, likeCount } : post,
      ),
    );
  };

  return (
    <PostContext.Provider
      value={{
        posts,
        addPost,
        refreshPosts,
        deletePost,
        updatePostLike,
        loading,
        isPostModalOpen,
        setIsPostModalOpen,
      }}
    >
      {children}
    </PostContext.Provider>
  );
}

export const usePosts = () => {
  const context = useContext(PostContext);
  if (!context)
    throw new Error("usePosts, PostProvider içinde kullanılmalıdır!");
  return context;
};
