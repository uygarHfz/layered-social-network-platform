import { useState, useEffect } from "react";

interface ReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (reason: string, description: string) => void;
}

export const ReportModal = ({
  isOpen,
  onClose,
  onSubmit,
}: ReportModalProps) => {
  const [reason, setReason] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    if (isOpen) {
      setReason("");
      setDescription("");
    }
  }, [isOpen]);

  const reasons = [
    "Spam",
    "Nefret Söylemi",
    "Taciz",
    "Uygunsuz İçerik",
    "Diğer",
  ];

  if (!isOpen) return null;

  const handleFinalSubmit = () => {
    if (reason.trim()) {
      onSubmit(reason, description);
      setReason("");
      setDescription("");
    }
  };

  return (
    <div className="fixed inset-0 z-150 flex items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      ></div>

      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-base-surface-50 border border-base-border-subtle w-full max-w-md rounded-2xl shadow-2xl z-160 overflow-hidden animate-in fade-in zoom-in duration-200"
      >
        <div className="p-6">
          <h3 className="text-xl font-bold text-base-text-50 mb-2">
            Gönderiyi Raporla
          </h3>
          <p className="text-sm text-base-text-400 mb-6">
            Bu gönderinin kuralları ihlal ettiğini mi düşünüyorsun? Lütfen bir
            sebep seçin.
          </p>

          <div className="flex flex-wrap gap-2 mb-6">
            {reasons.map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setReason(r)}
                className={`px-3 py-2 rounded-lg border text-xs font-bold transition-all ${
                  reason === r
                    ? "bg-base-primary border-base-primary text-base-text-900"
                    : "bg-base-surface-100 border-base-border-subtle text-base-text-100 hover:border-base-text-400"
                }`}
              >
                {r}
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-xs font-bold text-base-text-400 ml-1">
              Ek Açıklama (Opsiyonel)
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Detaylar..."
              className="w-full h-24 bg-base-surface-100 border border-base-border-subtle rounded-xl p-3 text-sm text-base-text-50 focus:border-base-primary focus:outline-none transition-all resize-none"
            />
          </div>

          <div className="flex gap-3 mt-8">
            <button
              onClick={onClose}
              className="flex-1 px-4 py-3 rounded-xl font-bold text-base-text-400 hover:bg-base-surface-100 transition-colors"
            >
              İptal
            </button>
            <button
              onClick={handleFinalSubmit}
              disabled={!reason}
              className="flex-1 px-4 py-3 rounded-xl font-bold bg-base-primary text-base-text-900 disabled:opacity-50 disabled:cursor-not-allowed hover:brightness-110 transition-all"
            >
              Gönder
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
