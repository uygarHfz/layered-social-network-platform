import type { Community } from "../types/community";
import { CommunityCard } from "./CommunityCard";

interface Props {
  communities: Community[];
  isJoinedFn: (id: number) => boolean;
  onAction: (community: any) => void;
}

export const CommunityGrid = ({ communities, isJoinedFn, onAction }: Props) => (
  <div className="p-6">
    <h3 className="text-sm font-black text-base-text-400 mb-6 uppercase tracking-wider">
      Popüler Topluluklar
    </h3>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {communities.map((community) => (
        <CommunityCard
          key={community.id}
          community={community}
          isJoined={isJoinedFn(community.id)}
          onAction={() => onAction(community)}
        />
      ))}
    </div>

    {communities.length === 0 && (
      <div className="py-20 text-center border-2 border-dashed border-base-border-subtle rounded-3xl">
        <p className="text-sm font-medium text-base-text-400 italic">
          Henüz keşfedilecek bir topluluk bulunamadı.
        </p>
      </div>
    )}
  </div>
);
