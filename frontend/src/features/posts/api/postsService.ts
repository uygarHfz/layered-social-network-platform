import api from "../../../api/axoisInstance";
import type { PostResponse } from "../types/post";

export const postService = {
  getUserPosts: async (username: string): Promise<PostResponse[]> => {
    const response = await api.get<PostResponse[]>(
      `/api/posts/user/${username}/posts`,
    );
    return response.data;
  },

  getUserSavedPosts: async (username: string): Promise<PostResponse[]> => {
    const response = await api.get<PostResponse[]>(
      `/api/posts/user/${username}/saved`,
    );
    return response.data;
  },

  createPost: async (
    content: string,
    communityId?: number | null,
    image?: File | null,
  ) => {
    const formData = new FormData();
    formData.append("content", content);

    if (communityId) {
      formData.append("communityId", communityId.toString());
    }

    if (image) {
      formData.append("image", image);
    }

    const response = await api.post<PostResponse>("/api/posts", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  },

  getAllPosts: async () => {
    const response = await api.get<PostResponse[]>("/api/posts");
    return response.data;
  },

  getPostById: async (postId: number) => {
    const response = await api.get<PostResponse>(`/api/posts/${postId}`);
    return response.data;
  },

  addComment: async (postId: number, content: string) => {
    const response = await api.post(`/api/posts/${postId}/comments`, {
      content,
    });
    return response.data;
  },

  getSavedPosts: async () => {
    const response = await api.get<PostResponse[]>("/api/posts/saved");
    return response.data;
  },

  getPostsByCommunity: async (communityId: number) => {
    const response = await api.get<PostResponse[]>(
      `/api/posts/community/${communityId}`,
    );
    return response.data;
  },

  deletePost: async (postId: number | string) => {
    const response = await api.delete(`/api/posts/${postId}`);
    return response.data;
  },

  reportPost: async (postId: number, reason: string, description: string) => {
    const response = await api.post(`/api/reports/posts/${postId}`, {
      reason,
      description,
    });
    return response.data;
  },

  toggleLike: async (postId: number) => {
    const response = await api.post(`/api/posts/${postId}/like`);
    return response.data;
  },

  toggleSave: async (postId: number) => {
    const response = await api.post(`/api/posts/${postId}/save`);
    return response.data;
  },

  getTrending: async () => {
    const response = await api.get<PostResponse[]>("/api/posts/trending");
    return response.data;
  },
};
