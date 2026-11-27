import { useState, useEffect } from "react";
import { postService } from "../api/postsService";
import type { PostResponse } from "../types/post";

export function usePostDetail(postId: string | undefined) {
  const [post, setPost] = useState<PostResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!postId) return;
    const fetchPost = async () => {
      try {
        setLoading(true);
        const data = await postService.getPostById(Number(postId));
        setPost(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchPost();
  }, [postId]);

  const addComment = async (content: string) => {
    if (!content.trim() || !post) return;
    try {
      setSubmitting(true);
      const addedComment = await postService.addComment(post.id, content);
      setPost({
        ...post,
        commentCount: (post.commentCount || 0) + 1,
        comments: [addedComment, ...(post.comments || [])],
      });
      return true;
    } catch (err) {
      return false;
    } finally {
      setSubmitting(false);
    }
  };

  return { post, loading, addComment, submitting };
}
