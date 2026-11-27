import { Skeleton } from "../../../components/common/Skeleton";

export const PostSkeleton = () => (
  <div className="bg-base-bg border border-base-border-subtle mb-4 rounded-md p-4 animate-pulse">
    <div className="sticky top-0 z-20 backdrop-blur-md bg-base-glass px-4 py-1.5 flex items-center gap-8 border-b border-base-border-subtle/50 h-[53px]">
      {/* Geri Butonu Yeri */}
      <div className="p-2">
        <Skeleton className="w-8 h-8 rounded-full" />
      </div>

      {/* Başlık ve Gönderi Sayısı Yeri */}
      <div className="flex flex-col gap-2">
        {/* Full Name Yeri */}
        <Skeleton className="w-32 h-5 rounded" />
        {/* Post Count Yeri */}
        <Skeleton className="w-20 h-3 rounded opacity-60" />
      </div>
    </div>
  </div>
);
