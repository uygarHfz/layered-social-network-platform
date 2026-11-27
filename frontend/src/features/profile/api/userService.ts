import api from "../../../api/axoisInstance";
import { type User } from "../../auth/types/auth";

export const userService = {
  getProfile: async (username: string): Promise<User> => {
    const response = await api.get<User>(`/api/users/user/${username}`);
    return response.data;
  },

  updateProfile: async (data: {
    fullName: string;
    bio: string;
  }): Promise<User> => {
    const response = await api.put<User>("/api/users/profile", data);
    return response.data;
  },

  uploadProfilePicture: async (file: File): Promise<string> => {
    const formData = new FormData();
    formData.append("file", file);

    const response = await api.post("/api/users/profile/picture", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    return response.data;
  },

  unbanUser: async (userId: number | string): Promise<void> => {
    await api.post(`/api/users/${userId}/unban`);
  },

  banUser: async (userId: number | string): Promise<void> => {
    await api.post(`/api/users/${userId}/ban`);
  },
};
