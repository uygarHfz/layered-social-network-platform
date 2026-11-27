export interface UserSnippet {
  id: number;
  username: string;
  fullName: string | null;
  profilePicture: string | null;
}

export interface CommunitySnippet {
  id: number;
  name: string;
  slug: string | null;
}

export interface CommentSnippet {
  id: number;
  content: string;
  createdAt: string;
  username: string;
  fullName: string;
  profilePicture: string | null;
}

export interface PostResponse {
  id: number;
  content: string;
  mediaUrl: string | null;
  createdAt: string;
  user: UserSnippet;
  username: string;
  fullName: string;
  communityId: number | null;
  communityName: string | null;
  likeCount: number;
  commentCount: number;
  isLiked: boolean;
  isSaved: boolean;
  comments?: CommentSnippet[];
}

export interface PostCreateRequest {
  content: string;
  communityId?: number | null;
  mediaUrl?: string | null;
}
