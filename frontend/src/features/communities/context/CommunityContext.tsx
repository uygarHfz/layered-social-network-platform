import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from "react";
import type { Community } from "../types/community";
import { communityService } from "../api/communityService";
import { useAuth } from "../../auth/hooks/useAuth";

interface CommunityContextType {
  communities: Community[];
  myCommunities: Community[];
  loading: boolean;
  isCreateModalOpen: boolean;
  setIsCreateModalOpen: (open: boolean) => void;
  activeCommunity: Community | null;
  setActiveCommunity: (community: Community | null) => void;
  refreshCommunities: () => Promise<void>;
  toggleJoin: (id: number) => Promise<void>;
  fetchCommunityDetail: (slug: string) => Promise<Community | null>;
}

const CommunityContext = createContext<CommunityContextType | undefined>(
  undefined,
);

export const CommunityProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [communities, setCommunities] = useState<Community[]>([]);
  const [myCommunities, setMyCommunities] = useState<Community[]>([]);
  const [loading, setLoading] = useState(true);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [activeCommunity, setActiveCommunity] = useState<Community | null>(
    null,
  );

  const { user, isAuthenticated } = useAuth();

  const refreshCommunities = useCallback(async () => {
    const token = localStorage.getItem("token");
    if (!token && !isAuthenticated) {
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      const [allData, joinedData] = await Promise.all([
        communityService.getCommunities(),
        communityService.getMyCommunities(),
      ]);
      setCommunities(allData);
      setMyCommunities(joinedData);
    } catch (err) {
      console.error("Topluluk verileri çekilirken hata:", err);
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    refreshCommunities();
  }, [isAuthenticated, user, refreshCommunities]);

  const toggleJoin = async (communityId: number) => {
    try {
      await communityService.toggleJoin(communityId);
      await refreshCommunities();
    } catch (err) {
      console.error("Katılma/Ayrılma hatası:", err);
    }
  };

  const fetchCommunityDetail = async (slug: string) => {
    try {
      return await communityService.getCommunityBySlug(slug);
    } catch (err) {
      console.error("Detay çekilemedi:", err);
      return null;
    }
  };

  return (
    <CommunityContext.Provider
      value={{
        communities,
        myCommunities,
        loading,
        isCreateModalOpen,
        setIsCreateModalOpen,
        activeCommunity,
        setActiveCommunity,
        refreshCommunities,
        toggleJoin,
        fetchCommunityDetail,
      }}
    >
      {children}
    </CommunityContext.Provider>
  );
};

export const useCommunity = () => {
  const context = useContext(CommunityContext);
  if (!context) throw new Error("useCommunity Provider içinde kullanılmalı!");
  return context;
};
