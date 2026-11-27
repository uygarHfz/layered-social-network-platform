import { useState, useEffect, useCallback } from "react";
import PanelService from "../api/PanelService"; 
import type { ReportResponse } from "../types/types";
import type { User } from "../../auth/types/auth";

export const usePanelData = () => {
  const [reports, setReports] = useState<ReportResponse[]>([]);
  const [bannedUsers, setBannedUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const fetchAllData = useCallback(async () => {
    setLoading(true);
    try {
      const [reportsData, bannedData] = await Promise.all([
        PanelService.getAllReports(),
        PanelService.getBannedUsers(),
      ]);
      setReports(reportsData);
      setBannedUsers(bannedData);
    } catch (error) {
      console.error("Panel verileri yüklenirken hata:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAllData();
  }, [fetchAllData]);

  // 🚀 1. GÖNDERİYİ SİL (PanelService'deki yeni metoda gidecek)
  const handleDeletePost = async (reportId: number) => {
    if (!window.confirm("Bu gönderi kaldırılacak ve dosya kapanacak, emin misiniz?")) return;
    try {
      await PanelService.deleteReportedPost(reportId);
      alert("Gönderi başarıyla imha edildi! 🚔");
      await fetchAllData();
    } catch (err) {
      alert("Silme işlemi başarısız oldu.");
    }
  };

  // 🚀 2. KULLANICIYI YASAKLA VE RAPORU KAPAT (Yeni eklendi)
  const handleBanUserFromReport = async (reportId: number) => {
    if (!window.confirm("Kullanıcı sistemden uzaklaştırılacak. Onaylıyor musunuz?")) return;
    try {
      await PanelService.banReportedUser(reportId);
      alert("Kullanıcı banlandı ve rapor kapatıldı! 🔨");
      await fetchAllData();
    } catch (err) {
      alert("Kullanıcı engellenirken bir hata oluştu.");
      console.error(err);
    }
  };

  // 🚀 3. ŞİKAYETİ REDDET VE KAPAT (Yeni eklendi)
  const handleDismissReport = async (reportId: number) => {
    try {
      await PanelService.dismissReport(reportId);
      alert("Şikayet asılsız bulundu ve reddedildi! 📁");
      await fetchAllData();
    } catch (err) {
      alert("Şikayet reddedilirken hata oluştu.");
    }
  };

  // Normal ban kaldırma işlemi (Eskisi gibi kalıyor)
  const handleUnbanUser = async (userId: number) => {
    try {
      await PanelService.unbanUser(userId); 
      setBannedUsers((prev) => prev.filter((user) => user.id !== userId));
      alert("Kullanıcı kısıtlaması kaldırıldı.");
    } catch (err) {
      alert("Kısıtlama kaldırılırken bir hata oluştu.");
    }
  };

  return {
    reports,
    bannedUsers,
    loading,
    handleDeletePost,
    handleBanUserFromReport,
    handleDismissReport,
    handleUnbanUser,
    refreshData: fetchAllData,
  };
};