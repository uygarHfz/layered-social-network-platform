interface ConfirmModalProps {
  isOpen: boolean;
  title: string;
  message: string;
  onConfirm: () => void;
  onClose: () => void;
}

export default function ConfirmModal({
  isOpen,
  title,
  message,
  onConfirm,
  onClose,
}: ConfirmModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-100 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-base-surface-100 border border-base-border-subtle w-full max-w-sm rounded-3xl p-6 shadow-2xl scale-in-center">
        <h3 className="text-lg font-black text-base-text-50 tracking-tight">
          {title}
        </h3>
        <p className="text-base-text-400 mt-2 text-[15px] leading-relaxed">
          {message}
        </p>

        <div className="flex gap-3 mt-8">
          <button
            onClick={onClose}
            className="flex-1 py-3 rounded-full font-bold text-sm bg-base-surface-200 text-base-text-200 hover:bg-base-surface-300 transition-all"
          >
            Vazgeç
          </button>
          <button
            onClick={() => {
              onConfirm();
              onClose();
            }}
            className="flex-1 py-3 rounded-full font-bold text-sm bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white transition-all"
          >
            Onayla
          </button>
        </div>
      </div>
    </div>
  );
}
