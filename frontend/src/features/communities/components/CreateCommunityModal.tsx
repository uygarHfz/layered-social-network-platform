import { useState, useEffect } from "react";
import { XMarkIcon } from "@heroicons/react/24/outline";
import { useCommunity } from "../context/CommunityContext";
import { communityService } from "../api/communityService";

export default function CreateCommunityModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [iconUrl, setIconUrl] = useState("");
  const [bannerUrl, setBannerUrl] = useState("");
  const [slug, setSlug] = useState("");
  const [privacy, setPrivacy] = useState<"PUBLIC" | "PRIVATE" | "RESTRICTED">(
    "PUBLIC",
  );

  const { refreshCommunities } = useCommunity();

  useEffect(() => {
    const generatedSlug = name
      .toLowerCase()
      .replace(/ı/g, "i")
      .replace(/ğ/g, "g")
      .replace(/ü/g, "u")
      .replace(/ş/g, "s")
      .replace(/ö/g, "o")
      .replace(/ç/g, "c")
      .replace(/[^\w\s-]/g, "")
      .replace(/[\s_-]+/g, "-")
      .replace(/^-+|-+$/g, "");
    setSlug(generatedSlug);
  }, [name]);

  if (!isOpen) return null;

  const handleSubmit = async () => {
    try {
      const payload = { name, description, slug, iconUrl, bannerUrl, privacy };
      await communityService.createCommunity(payload);
      await refreshCommunities();
      onClose();
      setName("");
      setDescription("");
      setSlug("");
    } catch (err) {
      console.error("Topluluk oluşturulamadı", err);
      alert("Hata oluştu kral, backend'i bir kontrol et.");
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-base-overlay/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-base-bg w-full max-w-lg rounded-2xl border border-base-border-strong shadow-base-shadow">
        <div className="px-6 py-4 border-b border-base-border-subtle flex justify-between items-center">
          <h3 className="text-xl font-black text-base-text-50 italic">
            Yeni Topluluk
          </h3>
          <button
            onClick={onClose}
            className="p-2 hover:bg-base-surface-100 rounded-full transition-colors cursor-pointer"
          >
            <XMarkIcon className="w-6 h-6 text-base-text-400" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-black text-base-primary uppercase tracking-tighter">
              Topluluk İsmi
            </label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Örn: React Geliştiricileri"
              className="w-full bg-base-surface-100 border border-base-border-subtle p-4 rounded-2xl text-base-text-50 outline-none focus:border-base-primary transition-all font-bold"
            />
            {slug && (
              <p className="text-xs text-base-text-500 ml-1 font-medium">
                URL:{" "}
                <span className="text-base-primary/80">
                  node.com/communities/
                </span>
                <span className="text-base-primary font-bold">{slug}</span>
              </p>
            )}
          </div>

          <div className="space-y-2">
            <label className="text-sm font-black text-base-primary uppercase tracking-tighter">
              Açıklama
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              placeholder="Topluluğun amacını kısaca anlat..."
              className="w-full bg-base-surface-100 border border-base-border-subtle p-4 rounded-2xl text-base-text-50 outline-none focus:border-base-primary transition-all font-medium resize-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-black text-base-primary uppercase tracking-tighter">
                İkon URL
              </label>
              <input
                value={iconUrl}
                onChange={(e) => setIconUrl(e.target.value)}
                placeholder="https://..."
                className="w-full bg-base-surface-100 border border-base-border-subtle p-3 rounded-xl text-sm text-base-text-50 outline-none focus:border-base-primary"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-black text-base-primary uppercase tracking-tighter">
                Banner URL
              </label>
              <input
                value={bannerUrl}
                onChange={(e) => setBannerUrl(e.target.value)}
                placeholder="https://..."
                className="w-full bg-base-surface-100 border border-base-border-subtle p-3 rounded-xl text-sm text-base-text-50 outline-none focus:border-base-primary"
              />
            </div>
          </div>
        </div>

        <div className="p-6 pt-2 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-6 py-2.5 text-sm font-black text-base-text-400 hover:text-base-text-200 transition-colors cursor-pointer uppercase tracking-widest"
          >
            İptal
          </button>
          <button
            onClick={handleSubmit}
            className="bg-base-primary text-base-text-900 px-10 py-3 rounded-full text-sm font-black shadow-lg shadow-base-primary-soft hover:bg-base-primary-deep active:scale-95 transition-all cursor-pointer uppercase tracking-widest"
          >
            Oluştur
          </button>
        </div>
      </div>
    </div>
  );
}
