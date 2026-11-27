import React from "react";
import ReportsTable from "../../features/panel/components/ReportsTable";
import BannedUsersTable from "../../features/panel/components/BannedUsersTable";
import { usePanelData } from "../../features/panel/hooks/usePanel";
import { PanelSection } from "../../features/panel/components/PanelSection";

const Panel: React.FC = () => {
 
  const {
    reports,
    bannedUsers,
    loading,
    handleDeletePost,
    handleBanUserFromReport, 
    handleDismissReport,     
    handleUnbanUser,
  } = usePanelData();

  if (loading)
    return (
      <div className="flex items-center justify-center min-h-screen bg-base-bg text-base-text-50 font-bold uppercase tracking-widest">
        Veriler yükleniyor...
      </div>
    );

  return (
    <div className="min-h-screen p-4 md:p-8 font-sans bg-base-bg text-base-text-100">
      <div className="max-w-7xl mx-auto">
        <header className="mb-10">
          <h1 className="text-4xl font-black mb-2 text-base-text-50 tracking-tighter uppercase">
            Yönetici Paneli
          </h1>
          <p className="text-sm text-base-text-300 font-medium max-w-2xl italic">
            Platform güvenliği için bekleyen şikayetleri inceleyin ve kuralları
            uygulayın.
          </p>
        </header>

        <hr className="my-10 border-base-border-default" />

        <PanelSection title="Aktif Şikayet Dosyaları" accent="primary">
          <ReportsTable
            reports={reports}
            // 🚀 2. ADIM: Kabloları doğru fonksiyonlara bağlıyoruz
            onDeletePost={handleDeletePost}
            onBanUser={handleBanUserFromReport} // Kullanıcıyı Yasakla butonuna gider
            onReject={handleDismissReport}      // Raporu Reddet butonuna gider
            onApprove={(id) => console.log("Rapor çözüldü:", id)} // Eğer ayrı bir onayla butonu varsa
          />
        </PanelSection>

        <PanelSection title="Kısıtlanmış Kullanıcılar" accent="error">
          <BannedUsersTable
            bannedUsers={bannedUsers}
            onUnban={handleUnbanUser}
          />
        </PanelSection>
      </div>
    </div>
  );
};

export default Panel;