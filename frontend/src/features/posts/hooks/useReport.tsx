import { useState } from "react";
import { postService } from "../api/postsService";

export const useReport = (postId: number) => {
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);
  const [isReporting, setIsReporting] = useState(false);
  const handleReportSubmit = async (reason: string, description: string) => {
    if (!reason || reason.trim() === "") {
      alert("Lütfen bir şikayet sebebi belirtin!");
      return;
    }

    setIsReporting(true);
    try {
      await postService.reportPost(postId, reason, description);
      alert("Şikayetiniz başarıyla iletildi.");
      setIsReportModalOpen(false);
    } catch (error: any) {
      const serverMessage =
        error.response?.data?.message || "Rapor gönderilirken bir hata oluştu.";

      console.error("Raporlama hatası:", error);
      alert(serverMessage);
    } finally {
      setIsReporting(false);
    }
  };

  return {
    isReportModalOpen,
    setIsReportModalOpen,
    isReporting,
    handleReportSubmit,
  };
};
