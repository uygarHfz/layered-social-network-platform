import AuthInput from "../../../components/common/AuthInput";
import ActionButton from "../../../components/common/ActionButton";
import { useLoginForm } from "../hooks/useLoginForm";
import { useAuth } from "../hooks/useAuth";

export default function LoginForm() {
  const { formData, error, isLoading, handleChange, handleSubmit } =
    useLoginForm();

  const { openAuthModal } = useAuth();

  const isEmailError =
    error?.toLowerCase().includes("e-posta") ||
    error?.toLowerCase().includes("email");
  const isPasswordError =
    error?.toLowerCase().includes("şifre") ||
    error?.toLowerCase().includes("password");

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-5 w-full"
      noValidate
    >
      <AuthInput
        name="email"
        type="email"
        placeholder="E-posta"
        value={formData.email}
        onChange={handleChange}
        error={error && isEmailError ? error : undefined}
      />

      <div className="flex flex-col gap-2">
        <AuthInput
          name="password"
          type="password"
          placeholder="Şifre"
          value={formData.password}
          onChange={handleChange}
          error={error && isPasswordError ? error : undefined}
        />
        <div className="text-end">
          <button
            onClick={() => openAuthModal("reset-password")}
            className="text-[11px] text-base-text-400 font-bold hover:text-base-primary transition-colors"
          >
            Şifremi Unuttum
          </button>
        </div>
      </div>

      <ActionButton
        type="submit"
        disabled={
          isLoading ||
          !!error ||
          formData.email === "" ||
          formData.password === ""
        }
      >
        {isLoading ? (
          <div className="flex items-center gap-2 justify-center">
            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            <span>Giriş Yapılıyor...</span>
          </div>
        ) : (
          "Giriş Yap"
        )}
      </ActionButton>
    </form>
  );
}
