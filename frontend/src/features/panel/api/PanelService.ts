
import api from "../../../api/axoisInstance";
import type { User } from "../../auth/types/auth";
import type { ReportResponse } from "../types/types";

const PanelService = {
  // Mevcut çalışan metotlar (Bunlara dokunmuyoruz)
  getAllReports: async (): Promise<ReportResponse[]> => {
    const response = await api.get<ReportResponse[]>("/api/admin/reports");
    return response.data;
  },

  getBannedUsers: async (): Promise<User[]> => {
    const response = await api.get<User[]>("/api/admin/users/banned");
    return response.data;
  },

  banUser: async (userId: number): Promise<void> => {
    await api.post(`/api/admin/users/${userId}/ban`);
  },

  unbanUser: async (userId: number): Promise<void> => {
    await api.post(`/api/admin/users/${userId}/unban`);
  },

  updateReportStatus: async (reportId: number, status: string): Promise<void> => {
    await api.put(`/api/reports/${reportId}/status?status=${status}`);
  },


  // 1. Gönderiyi Sil ve Kapat
  deleteReportedPost: async (reportId: number): Promise<void> => {
    await api.delete(`/api/reports/${reportId}/delete-post`);
  },

  // 2. Kullanıcıyı Şikayetten Banla ve Kapat
  banReportedUser: async (reportId: number): Promise<void> => {
    await api.post(`/api/reports/${reportId}/ban-user`);
  },

  // 3. Şikayeti Reddet ve Kapat
  dismissReport: async (reportId: number): Promise<void> => {
    await api.put(`/api/reports/${reportId}/dismiss`);
  }
};

export default PanelService;