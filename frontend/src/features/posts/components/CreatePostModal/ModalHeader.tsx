import { XMarkIcon } from "@heroicons/react/24/outline";

interface Props {
  onClose: () => void;
}

export const ModalHeader = ({ onClose }: Props) => (
  <div className="px-6 py-4 border-b border-base-border-subtle flex justify-between items-center bg-base-surface-50">
    <h3 className="text-xl font-black text-base-text-50 italic">
      Yeni Gönderi
    </h3>
    <button
      onClick={onClose}
      className="p-2 hover:bg-base-surface-200 rounded-full transition-colors"
    >
      <XMarkIcon className="w-6 h-6 text-base-text-400" />
    </button>
  </div>
);
