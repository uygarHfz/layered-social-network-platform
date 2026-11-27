import { useState } from "react";
import { useAuth } from "../../../features/auth/hooks/useAuth";
import {
  ArrowRightOnRectangleIcon,
  UserIcon,
} from "@heroicons/react/24/outline";
import ConfirmModal from "../../../components/common/ConfirmModal";
import { useNavigate } from "react-router-dom";

export const SidebarUserSection = () => {
  const { user, logout, openAuthModal } = useAuth();
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const navigate = useNavigate();

  if (!user) {
    return (
      <div className="px-2">
        <button
          onClick={() => openAuthModal("login")}
          className="w-10 h-10 bg-base-primary rounded-xl flex items-center justify-center text-base-text-900 shadow-md xl:hidden hover:scale-105 transition-transform"
        >
          <UserIcon className="w-5 h-5" />
        </button>

        <button
          onClick={() => openAuthModal("login")}
          className="hidden xl:flex items-center justify-center gap-3 w-full py-3 bg-base-surface-50 border border-base-border-subtle rounded-2xl hover:border-base-primary transition-all group"
        >
          <span className="text-[11px] font-black uppercase tracking-widest text-base-text-400 group-hover:text-base-primary">
            Giriş Yap
          </span>
        </button>
      </div>
    );
  }

  const avatarUrl = user?.profilePicture
    ? `http://localhost:8080${user.profilePicture}`
    : null;

  return (
    <div
      onClick={() => navigate(`/${user.username}`)}
      className="flex items-center justify-center xl:justify-between p-2 hover:bg-base-surface-50 rounded-2xl transition-all group cursor-pointer border border-transparent hover:border-base-border-subtle"
    >
      <div className="flex items-center gap-0 xl:gap-3 min-w-0">
        <div className="w-9 h-9 rounded-xl overflow-hidden border border-base-border-default shrink-0 group-hover:border-base-primary transition-colors bg-base-surface-100 flex items-center justify-center">
          {avatarUrl ? (
            <img
              src={avatarUrl}
              alt="User"
              className="w-full h-full object-cover"
            />
          ) : (
            <span className="text-[14px] font-black italic text-base-primary">
              {user.fullName?.[0].toUpperCase()}
            </span>
          )}
        </div>

        <div className="hidden xl:block overflow-hidden">
          <p className="text-[11px] font-black text-base-text-50 truncate uppercase tracking-tight">
            {user.fullName}
          </p>
          <p className="text-[10px] font-bold text-base-text-400 truncate italic">
            @{user.username}
          </p>
        </div>
      </div>

      <button
        onClick={(e) => {
          e.stopPropagation();
          setIsConfirmOpen(true);
        }}
        className="hidden xl:block p-2 text-base-text-400 hover:text-base-error transition-colors"
      >
        <ArrowRightOnRectangleIcon className="w-5 h-5" />
      </button>

      <ConfirmModal
        isOpen={isConfirmOpen}
        title="Çıkış yap"
        message="Oturumu sonlandırmak istediğine emin misin?"
        onConfirm={() => {
          logout();
          setIsConfirmOpen(false);
        }}
        onClose={() => setIsConfirmOpen(false)}
      />
    </div>
  );
};
