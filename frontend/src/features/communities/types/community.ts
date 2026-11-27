import type { User } from "../../auth/types/auth";

export interface Community {
  id: number;
  name: string;
  slug: string;
  description: string;
  iconUrl?: string;
  bannerUrl?: string;
  createdAt: string;
  ownerId: number;
  ownerUsername: string;

  memberCount: number;
  isJoined?: boolean;

  privacy: "PUBLIC" | "PRIVATE" | "RESTRICTED";
  category?: string;

  members?: User[];
}
