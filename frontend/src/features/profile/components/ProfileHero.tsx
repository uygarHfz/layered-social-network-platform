export const ProfileHero = ({
  profilePicture,
  fullName,
}: {
  profilePicture: string | null;
  fullName: string;
}) => {
  // 🚀 Backend base URL'ini ekliyoruz
  const imageUrl = profilePicture
    ? `http://localhost:8080${profilePicture}`
    : null;

  // Harf avatarı için senin tasarımı bozmayan şık bir fallback
  const fallbackAvatar = `https://ui-avatars.com/api/?name=${encodeURIComponent(
    fullName || "User",
  )}&background=0D0D0D&color=fff&size=256&bold=true`;

  return (
    <div className="h-48 sm:h-52 z-0 bg-base-surface-100 w-full relative">
      {/* Profil Resmi Container */}
      <div className="absolute -bottom-16 left-4 rounded-full border-[6px] border-base-bg w-32 h-32 bg-base-bg overflow-hidden shadow-2xl group cursor-pointer">
        <img
          src={imageUrl || fallbackAvatar}
          alt={fullName}
          className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
          onError={(e) => {
            // Eğer resim yüklenirken bir hata olursa fallback'e dön
            (e.target as HTMLImageElement).src = fallbackAvatar;
          }}
        />

        {/* Hover efekti (Opsiyonel: Düzenle ikonunu buraya da koyabilirsin) */}
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <span className="text-[10px] text-white font-black italic">
            GÖRÜNTÜLE
          </span>
        </div>
      </div>
    </div>
  );
};
