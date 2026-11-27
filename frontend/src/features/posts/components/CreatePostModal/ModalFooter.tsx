import { PhotoIcon } from "@heroicons/react/24/outline";

interface Props {
  onClose: () => void;
  onSubmit: () => void;
  onImageClick: () => void;
  isSubmitting: boolean;
  isContentEmpty: boolean;
  hasImage: boolean;
}

export const ModalFooter = ({
  onClose,
  onSubmit,
  onImageClick,
  isSubmitting,
  isContentEmpty,
  hasImage,
}: Props) => (
  <div className="px-6 py-4 border-t border-base-border-subtle flex justify-between items-center bg-base-surface-50">
    <button
      type="button"
      onClick={onImageClick}
      className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all ${
        hasImage
          ? "text-base-primary bg-base-primary/10"
          : "text-base-text-400 hover:bg-base-surface-200"
      }`}
    >
      <PhotoIcon className="w-6 h-6" />
      <span className="text-[10px] font-black uppercase tracking-widest hidden sm:inline">
        {hasImage ? "GÖRSEL DEĞİŞTİR" : "GÖRSEL EKLE"}
      </span>
    </button>

    <div className="flex items-center gap-4">
      <button
        onClick={onClose}
        className="text-xs font-black text-base-text-400 hover:text-base-text-100 uppercase tracking-widest"
      >
        İPTAL
      </button>
      <button
        onClick={onSubmit}
        disabled={isSubmitting || isContentEmpty}
        className="bg-base-primary text-base-text-900 px-10 py-3 rounded-2xl font-black text-sm hover:scale-105 active:scale-95 transition-all shadow-lg shadow-base-primary-soft disabled:opacity-50 disabled:scale-100 uppercase italic tracking-tighter"
      >
        {isSubmitting ? "PAYLAŞILIYOR..." : "PAYLAŞ"}
      </button>
    </div>
  </div>
);
