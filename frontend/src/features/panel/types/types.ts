export type ReportStatus = "PENDING" | "RESOLVED" | "REJECTED";

export interface ReportResponse {
  id: number;
  reporterUsername: string;
  reportedPostId: number;
  reportedUserId: number;
  reportedUsername: string;
  reason: string;
  description: string;
  status: ReportStatus;
  createdAt: string;
}

export interface BannedUser {
  id: string | number;
  username: string;
  reason: string;
  banDate: string;
  unbanDate: string | null;
}

export type ReportUser = ReportResponse;
