import { useState, useEffect } from "react";
import ActionButton from "../../../components/common/ActionButton";
import { userService } from "../api/userService";
import { toast } from "react-hot-toast";
import { ProfilePictureUpload } from "./ProfilePictureUpload";

export function EditProfileModal({ isOpen, onClose, user }: any) {
  const [fullName, setFullName] = useState(user?.fullName || "");
  const [bio, setBio] = useState(user?.bio || "");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setFullName(user?.fullName || "");
      setBio(user?.bio || "");
    }
  }, [isOpen, user]);

  if (!isOpen) return null;

  const handleSubmit = async () => {
    setLoading(true);
    try {
      await userService.updateProfile({ fullName, bio });

      toast.success("Profil başarıyla güncellendi! 🚀");
      onClose();
      setTimeout(() => window.location.reload(), 500);
    } catch (error: any) {
      console.error("Güncelleme hatası:", error);

      let message = "Bir hata oluştu";

      if (error.response?.data) {
        if (typeof error.response.data === "string") {
          message = error.response.data;
        } else if (error.response.data.message) {
          message = error.response.data.message;
        } else if (error.response.data.error) {
          message = error.response.data.error;
        }
      } else {
        message = error.message;
      }

      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="bg-base-bg w-full max-w-md border border-base-border-subtle rounded-[32px] overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-base-border-subtle">
          <button
            onClick={onClose}
            className="text-base-text-400 hover:text-base-text-50 p-2 rounded-full hover:bg-base-surface-100 transition-colors"
          >
            <span className="text-xl font-bold">✕</span>
          </button>
          <h2 className="font-black text-base-text-50 italic tracking-tight">
            PROFİLİ DÜZENLE
          </h2>
          <ActionButton
            onClick={handleSubmit}
            disabled={loading}
            className="px-6 py-1.5 rounded-full text-[11px] font-black italic uppercase tracking-wider"
          >
            {loading ? "..." : "KAYDET"}
          </ActionButton>
        </div>

        <div className="p-6 space-y-6">
          {/* Profil Resmi Seçme Alanı (BİZİM MOTOR) */}
          <div className="flex flex-col items-center">
            <ProfilePictureUpload />
          </div>

          {/* Ad Soyad Input */}
          <div className="space-y-1.5">
            <label className="text-[11px] font-black text-base-text-400 uppercase tracking-[0.2em] px-1 italic">
              Ad Soyad
            </label>
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Adınızı girin..."
              className="w-full bg-base-surface-50 border border-base-border-subtle rounded-2xl p-4 text-sm text-base-text-50 focus:outline-none focus:border-base-primary transition-all font-bold placeholder:text-base-text-400/50"
            />
          </div>

          {/* Hakkında Textarea */}
          <div className="space-y-1.5">
            <div className="flex justify-between px-1">
              <label className="text-[11px] font-black text-base-text-400 uppercase tracking-[0.2em] italic">
                Hakkında
              </label>
              <span
                className={`text-[10px] font-black italic ${bio.length >= 160 ? "text-red-500" : "text-base-text-400"}`}
              >
                {bio.length}/160
              </span>
            </div>
            <textarea
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              maxLength={160}
              placeholder="Kendinden bahset..."
              className="w-full bg-base-surface-50 border border-base-border-subtle rounded-2xl p-4 text-sm text-base-text-50 focus:outline-none focus:border-base-primary transition-all font-bold min-h-[120px] resize-none placeholder:text-base-text-400/50"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
