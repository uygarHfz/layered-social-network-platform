import { useState, useRef } from "react";
import { usePosts } from "../../context/PostContext";
import { useCommunity } from "../../../communities/context/CommunityContext";
import { postService } from "../../api/postsService";
import { CommunitySelector } from "./CommunitySelector";
import { ModalHeader } from "./ModalHeader";
import { ModalFooter } from "./ModalFooter";
import { toast } from "react-hot-toast";
import { XMarkIcon, PhotoIcon } from "@heroicons/react/24/outline";

const CreatePostModal = () => {
  const [content, setContent] = useState("");
  const [selectedCommunityId, setSelectedCommunityId] = useState<number | null>(
    null,
  );
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const { isPostModalOpen, setIsPostModalOpen, addPost } = usePosts();
  const { activeCommunity, myCommunities } = useCommunity();

  if (!isPostModalOpen) return null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const removeImage = () => {
    setSelectedFile(null);
    setPreviewUrl(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleSubmit = async () => {
    const trimmedContent = content.trim();
    if (!trimmedContent || isSubmitting) return;

    try {
      setIsSubmitting(true);

      const communityId = activeCommunity?.id || selectedCommunityId;

      const newPost = await postService.createPost(
        trimmedContent,
        communityId || undefined,
        selectedFile || undefined,
      );

      addPost(newPost);
      toast.success("Gönderi başarıyla paylaşıldı!");

      // Reset
      setContent("");
      removeImage();
      setSelectedCommunityId(null);
      setIsPostModalOpen(false);
    } catch (err: any) {
      toast.error("Gönderi paylaşılamadı.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-110 flex items-center justify-center p-4 bg-base-overlay/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-base-bg w-full max-w-xl rounded-[32px] border border-base-border-strong shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        <ModalHeader onClose={() => setIsPostModalOpen(false)} />

        <div className="p-6 space-y-4 overflow-y-auto custom-scrollbar">
          {!activeCommunity && (
            <CommunitySelector
              selectedId={selectedCommunityId}
              onSelect={setSelectedCommunityId}
              communities={myCommunities}
            />
          )}

          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder={
              activeCommunity
                ? `${activeCommunity.name} topluluğunda paylaş...`
                : "Neler oluyor?"
            }
            className="w-full min-h-32 bg-transparent text-base-text-50 text-lg outline-none resize-none placeholder:text-base-text-600 font-medium py-2"
            autoFocus
          />

          {previewUrl && (
            <div className="relative rounded-[24px] overflow-hidden border border-base-border-subtle group">
              <img
                src={previewUrl}
                className="w-full h-auto max-h-80 object-cover"
              />
              <button
                onClick={removeImage}
                className="absolute top-3 right-3 p-2 bg-base-bg/60 backdrop-blur-md rounded-full text-base-text-50 hover:bg-base-error transition-all"
              >
                <XMarkIcon className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>

        <input
          type="file"
          ref={fileInputRef}
          className="hidden"
          accept="image/*"
          onChange={handleFileChange}
        />

        <ModalFooter
          onClose={() => setIsPostModalOpen(false)}
          onSubmit={handleSubmit}
          onImageClick={() => fileInputRef.current?.click()}
          isSubmitting={isSubmitting}
          isContentEmpty={!content.trim()}
          hasImage={!!previewUrl}
        />
      </div>
    </div>
  );
};

export default CreatePostModal;
