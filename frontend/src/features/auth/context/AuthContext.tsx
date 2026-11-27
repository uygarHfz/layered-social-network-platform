import {
  createContext,
  useEffect,
  useState,
  type ReactNode,
  useCallback,
} from "react";
import { type User } from "../types/auth";
import { authService } from "../api/authService";
import api from "../../../api/axoisInstance";

type AuthView = "login" | "register" | "reset-password";

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isAdmin: boolean;
  isCommunityAdmin: (ownerUsername: string | null) => boolean;
  loading: boolean;
  login: (token: string, user: User) => void;
  logout: () => void;
  updateUser: (data: Partial<User>) => void;
  isAuthModalOpen: boolean;
  openAuthModal: (view?: AuthView) => void;
  closeAuthModal: () => void;
  authModalView: AuthView;
}

export const AuthContext = createContext<AuthContextType | undefined>(
  undefined,
);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalView, setAuthModalView] = useState<AuthView>("login");

  const isAuthenticated = !!user;

  const isAdmin = user?.role?.toUpperCase() === "SUPER_ADMIN";

  const isCommunityAdmin = useCallback(
    (ownerUsername: string | null) => {
      if (!user || !ownerUsername) return false;
      return isAdmin || user.username === ownerUsername;
    },
    [user, isAdmin],
  );

  const logout = useCallback(() => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    setUser(null);
    delete api.defaults.headers.common["Authorization"];
    window.location.href = "/";
  }, []);

  const handleSessionExpired = useCallback(() => {
    if (!localStorage.getItem("token")) return;

    console.warn("Oturum süresi doldu.");
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    setUser(null);
    delete api.defaults.headers.common["Authorization"];

    alert("Oturum süreniz doldu. Lütfen tekrar giriş yapın. 👀");
  }, []);

  useEffect(() => {
    const initializeAuth = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const data = await authService.getMe();
        setUser(data);
      } catch (error: any) {
        if (
          error.response &&
          (error.response.status === 401 || error.response.status === 403)
        ) {
          handleSessionExpired();
        }
      } finally {
        setLoading(false);
      }
    };

    initializeAuth();

    const onTokenExpiredEvent = () => handleSessionExpired();
    window.addEventListener("token-expired", onTokenExpiredEvent);

    const checkTokenExpiration = setInterval(() => {
      const token = localStorage.getItem("token");
      if (token) {
        try {
          const payload = JSON.parse(atob(token.split(".")[1]));
          if (Date.now() >= payload.exp * 1000) {
            handleSessionExpired();
          }
        } catch (e) {
          handleSessionExpired();
        }
      }
    }, 5000);

    return () => {
      window.removeEventListener("token-expired", onTokenExpiredEvent);
      clearInterval(checkTokenExpiration);
    };
  }, [handleSessionExpired]);

  const login = (token: string, userData: User) => {
    setLoading(true);
    localStorage.setItem("token", token);
    localStorage.setItem("username", userData.username);
    setUser(userData);
    setIsAuthModalOpen(false);
    setLoading(false);
  };

  const openAuthModal = (view: AuthView = "login") => {
    setAuthModalView(view);
    setIsAuthModalOpen(true);
  };

  const closeAuthModal = () => setIsAuthModalOpen(false);

  const updateUser = (data: Partial<User>) => {
    setUser((prev) => (prev ? { ...prev, ...data } : null));
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        isAdmin,
        isCommunityAdmin,
        loading,
        login,
        logout,
        updateUser,
        isAuthModalOpen,
        openAuthModal,
        closeAuthModal,
        authModalView,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
