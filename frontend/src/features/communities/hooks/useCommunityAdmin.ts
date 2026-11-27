import { useState, useEffect, useCallback } from "react";
import { toast } from "react-hot-toast";
import { communityService } from "../api/communityService";

export const useCommunityAdmin = (slug: string | undefined) => {
  const [community, setCommunity] = useState<any>(null);
  const [members, setMembers] = useState<any[]>([]);
  const [bannedUsers, setBannedUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchData = useCallback(async () => {
    if (!slug) return;
    try {
      setLoading(true);
      const data = await communityService.getCommunityBySlug(slug);
      setCommunity(data);

      const [mList, bList] = await Promise.all([
        communityService.getCommunityMembersList(data.id),
        communityService.getBannedUsersOfCommunity(data.id),
      ]);
      setMembers(mList || []);
      setBannedUsers(bList || []);
    } catch (err) {
      toast.error("Veriler senkronize edilemedi.");
    } finally {
      setLoading(false);
    }
  }, [slug]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const banUser = async (userId: number) => {
    await communityService.banUserFromCommunity(community.id, userId);
    setMembers((prev) => prev.filter((m) => m.id !== userId));
    const updatedBanned = await communityService.getBannedUsersOfCommunity(
      community.id,
    );
    setBannedUsers(updatedBanned);
  };

  const unbanUser = async (username: string) => {
    await communityService.unbanUser(community.id, username);
    setBannedUsers((prev) => prev.filter((u) => u.username !== username));
  };

  return { community, members, bannedUsers, loading, banUser, unbanUser };
};
