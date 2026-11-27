import { XMarkIcon } from "@heroicons/react/24/outline";
import LoginForm from "./LoginForm";
import RegisterForm from "./RegisterForm";
import ResetPasswordForm from "./ResetPasswordForm";
import { AuthViewWrapper } from "./AuthViewWrapper";
import { useAuth } from "../hooks/useAuth";

export default function AuthModal() {
  const { isAuthModalOpen, closeAuthModal, authModalView, openAuthModal } =
    useAuth();

  if (!isAuthModalOpen) return null;

  return (
    <div className="fixed inset-0 z-999 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-md"
        onClick={closeAuthModal}
      />

      <div className="relative w-full max-w-md animate-in zoom-in-95 duration-200">
        <button
          onClick={closeAuthModal}
          className="absolute right-4 top-4 p-2 text-base-text-400 hover:text-base-text-50 z-20 cursor-pointer"
        >
          <XMarkIcon className="w-6 h-6" />
        </button>

        {authModalView === "login" && (
          <AuthViewWrapper
            title="Tekrar Hoş Geldin"
            description="Topluluğa geri dönmek için bilgilerini gir."
            footerText="Henüz üye değil misin?"
            footerActionText="Hemen Katıl"
            onFooterAction={() => openAuthModal("register")}
          >
            <LoginForm />
          </AuthViewWrapper>
        )}

        {authModalView === "register" && (
          <AuthViewWrapper
            title="Aramıza Katıl"
            description="Yeni bir profil oluştur ve paylaşmaya başla."
            footerText="Zaten üye misin?"
            footerActionText="Giriş Yap"
            onFooterAction={() => openAuthModal("login")}
          >
            <RegisterForm />
          </AuthViewWrapper>
        )}

        {authModalView === "reset-password" && (
          <AuthViewWrapper
            title="Şifre Yenileme"
            description="E-posta adresini gir, sana bir bağlantı gönderelim."
            footerText="Giriş sayfasına dön"
            footerActionText="Giriş Yap"
            onFooterAction={() => openAuthModal("login")}
          >
            <ResetPasswordForm />
          </AuthViewWrapper>
        )}
      </div>
    </div>
  );
}
