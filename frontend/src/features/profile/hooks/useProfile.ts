import { useState, useEffect } from "react";
import { PROFILE_TABS } from "../constants/profileTabs";
import { userService } from "../api/userService";
import type { User } from "../../auth/types/auth";
import { postService } from "../../posts/api/postsService";

export const useProfile = (username: string | undefined, activeTab: string) => {
  const [profileUser, setProfileUser] = useState<User | null>(null);
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfileData = async () => {
      if (!username) return;
      setLoading(true);
      try {
        const userRes = await userService.getProfile(username);
        setProfileUser(userRes);

        let postData;
        if (activeTab === PROFILE_TABS.POSTS) {
          postData = await postService.getUserPosts(username);
        } else if (activeTab === PROFILE_TABS.LIKES) {
          postData = await postService.getUserSavedPosts(username);
        }

        if (postData) setPosts(postData);
      } catch (err) {
        console.error("Profil hatası:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProfileData();
  }, [username, activeTab]);

  return { profileUser, posts, loading };
};
