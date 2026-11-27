import { Skeleton } from "../../../components/common/Skeleton";

export const ProfileSkeleton = () => {
  return (
    <div className="w-full mx-auto border-x border-base-border-subtle min-h-screen bg-base-bg">
      <div className="sticky top-0 z-20 backdrop-blur-md bg-base-glass px-4 py-1.5 flex items-center gap-8 border-b border-base-border-subtle/50 h-53px">
        <div className="p-2">
          <Skeleton className="w-8 h-8 rounded-full" />
        </div>

        <div className="flex flex-col gap-2">
          <Skeleton className="w-32 h-5 rounded" />
          <Skeleton className="w-20 h-3 rounded opacity-60" />
        </div>
      </div>
      <div className="relative">
        <Skeleton className="h-48 w-full rounded-none" duration={2} />
        <div className="absolute -bottom-16 left-4">
          <Skeleton
            className="w-32 h-32 rounded-full border-4 border-base-bg"
            duration={1.2}
          />
        </div>
      </div>

      <div className="flex justify-end px-4 pt-3">
        <Skeleton className="w-28 h-9 rounded-full" />
      </div>

      <div className="px-4 mt-8 flex flex-col gap-4">
        <Skeleton className="w-48 h-7" duration={1.5} />
        <Skeleton className="w-32 h-4 opacity-60" duration={1.8} />

        <div className="space-y-2 mt-4">
          <Skeleton className="w-full h-4" duration={1.5} />
          <Skeleton className="w-4/5 h-4" duration={1.5} />
        </div>

        <div className="flex gap-4 mt-2">
          <Skeleton className="w-20 h-4" />
          <Skeleton className="w-20 h-4" />
        </div>
      </div>
    </div>
  );
};
