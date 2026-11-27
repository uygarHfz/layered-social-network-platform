import api from "../../../api/axoisInstance";
import type { User } from "../../auth/types/auth";
import type { Community } from "../types/community";

export type CreateCommunityDTO = Omit<
  Community,
  "id" | "createdAt" | "ownerId" | "memberCount" | "isJoined"
>;

export const communityService = {
  createCommunity: async (data: Partial<Community>): Promise<Community> => {
    const response = await api.post<Community>("/api/communities", data);
    return response.data;
  },
  getCommunities: async () => {
    const response = await api.get<Community[]>("/api/communities");
    return response.data;
  },
  getMyCommunities: async () => {
    const response = await api.get<Community[]>("/api/communities/joined");
    return response.data;
  },
  getCommunityMembersList: async (communityId: number): Promise<User[]> => {
    const response = await api.get<User[]>(
      `/api/communities/${communityId}/members`,
    );
    return response.data;
  },
  toggleJoin: async (communityId: number) => {
    const response = await api.post(`/api/communities/${communityId}/join`);
    return response.data;
  },
  getCommunityBySlug: async (slug: string): Promise<Community> => {
    const response = await api.get<Community>(`/api/communities/slug/${slug}`);
    return response.data;
  },

  getBannedUsersOfCommunity: async (communityId: number): Promise<User[]> => {
    const response = await api.get<User[]>(
      `/api/communities/${communityId}/banned-users`,
    );
    return response.data;
  },

  kickUser: async (communityId: number, userId: number): Promise<string> => {
    const response = await api.delete(
      `/api/communities/${communityId}/members/${userId}`,
    );
    return response.data;
  },

  banUserFromCommunity: async (
    communityId: number,
    userId: number,
  ): Promise<string> => {
    const response = await api.put(
      `/api/communities/${communityId}/ban/${userId}`,
    );
    return response.data;
  },

  unbanUser: async (communityId: number, username: string): Promise<string> => {
    const response = await api.delete(
      `/api/communities/${communityId}/unban/${username}`,
    );
    return response.data;
  },
};
