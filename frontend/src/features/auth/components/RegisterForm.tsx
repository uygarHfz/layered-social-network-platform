import AuthInput from "../../../components/common/AuthInput";
import ActionButton from "../../../components/common/ActionButton";
import { useRegisterForm } from "../hooks/useRegisterForm";

export default function RegisterForm() {
  const { formData, error, isLoading, handleChange, handleSubmit } =
    useRegisterForm();

  const getFieldError = (fieldName: string) => {
    if (!error) return undefined;

    const err = error.toLowerCase();

    if (
      fieldName === "firstName" &&
      (err.includes("adın") || err.includes("isim"))
    )
      return "Adını girmelisin.";
    if (
      fieldName === "lastName" &&
      (err.includes("soyadın") || err.includes("soyad"))
    )
      return "Soyadını girmelisin.";
    if (
      fieldName === "username" &&
      (err.includes("kullanıcı") || err.includes("username"))
    )
      return "Kullanıcı adı en az 3 karakter olmalı.";
    if (
      fieldName === "email" &&
      (err.includes("e-posta") || err.includes("email"))
    )
      return "Geçerli bir e-posta gir.";
    if (
      fieldName === "password" &&
      (err.includes("şifre") || err.includes("password"))
    )
      return "Şifre en az 6 karakter olmalı.";

    return undefined;
  };
  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-4 w-full"
      noValidate
    >
      <div className="grid grid-cols-2 gap-4">
        <AuthInput
          name="firstName"
          placeholder="Adın"
          value={formData.firstName}
          onChange={handleChange}
          error={getFieldError("firstName")}
        />
        <AuthInput
          name="lastName"
          placeholder="Soyadın"
          value={formData.lastName}
          onChange={handleChange}
          error={getFieldError("lastName")}
        />
      </div>

      <AuthInput
        name="username"
        placeholder="Kullanıcı Adı"
        value={formData.username}
        onChange={handleChange}
        error={getFieldError("username")}
      />

      <AuthInput
        name="email"
        type="email"
        placeholder="E-posta"
        value={formData.email}
        onChange={handleChange}
        error={getFieldError("email")}
      />

      <AuthInput
        name="password"
        type="password"
        placeholder="Şifre"
        value={formData.password}
        onChange={handleChange}
        error={getFieldError("password")}
      />

      <ActionButton
        type="submit"
        disabled={
          isLoading ||
          !formData.firstName.trim() ||
          !formData.username.trim() ||
          !formData.email.trim() ||
          !formData.password.trim()
        }
        error={error}
      >
        {isLoading ? (
          <div className="flex items-center gap-2 justify-center">
            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            <span>Hesap Oluşturuluyor...</span>
          </div>
        ) : (
          "Kayıt Ol"
        )}
      </ActionButton>
    </form>
  );
}
