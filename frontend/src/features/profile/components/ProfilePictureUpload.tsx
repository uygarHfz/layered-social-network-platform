import { useRef, useContext, useState } from "react";
import { AuthContext } from "../../auth/context/AuthContext";
import api from "../../../api/axoisInstance";

export const ProfilePictureUpload = () => {
  const { user } = useContext(AuthContext) as any;
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [isUploading, setIsUploading] = useState(false);

  const handleFileChange = async (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = event.target.files?.[0];
    if (!file || !user) return;

    const formData = new FormData();
    formData.append("file", file);

    try {
      setIsUploading(true);
      const response = await api.post(
        `/api/users/${user.username}/upload-profile-picture`,
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
        },
      );

      alert("Profil fotoğrafı jilet gibi güncellendi! 😎");
      // F5 Atıyoruz ki Emirhan'ın yazdığı kodlar yeni resmi veritabanından çeksin
      window.location.reload();
    } catch (error) {
      console.error("Fotoğraf yüklenemedi:", error);
      alert("Resim yüklenirken hata oldu backend loglarına bak kanka.");
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="flex flex-col items-center space-y-4 p-4">
      <div
        className="relative group cursor-pointer"
        onClick={() => !isUploading && fileInputRef.current?.click()}
      >
        <img
          src={
            user?.profilePicture
              ? `http://localhost:8080/uploads/posts/${user.profilePicture}`
              : "https://via.placeholder.com/150"
          }
          alt="Profil"
          // Yüklenirken resim soluklaşsın diye ufak bir Tailwind efekti ekledik
          className={`w-32 h-32 rounded-full object-cover border-4 border-gray-300 shadow-md transition-opacity ${isUploading ? "opacity-50" : "group-hover:opacity-80"}`}
        />
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
          <span className="text-white font-bold drop-shadow-md">
            {isUploading ? "Yükleniyor ⏳" : "Değiştir"}
          </span>
        </div>
      </div>

      <input
        type="file"
        accept="image/*"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
      />
    </div>
  );
};
