import { useNavigate } from "react-router-dom";
import { useAuth } from "./useAuth";
import { useState } from "react";
import { authService } from "../api/authService";

export const useRegisterForm = () => {
  const navigate = useNavigate();
  const { login, closeAuthModal } = useAuth();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    username: "",
    email: "",
    password: "",
    profilePicture: null,
  });

  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (error) setError("");
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    let errorMessages: string[] = [];

    if (!formData.firstName.trim()) errorMessages.push("Adın");
    if (!formData.lastName.trim()) errorMessages.push("Soyadın");

    if (formData.username.length < 3) errorMessages.push("Kullanıcı Adı");

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) errorMessages.push("E-posta");

    if (formData.password.length < 6) errorMessages.push("Şifre");

    if (errorMessages.length > 0) {
      setError(`Lütfen şu alanları düzelt: ${errorMessages.join(", ")}`);
      return;
    }

    setIsLoading(true);
    const fullName = `${formData.firstName} ${formData.lastName}`.trim();
    const registerData = {
      fullName,
      username: formData.username,
      email: formData.email,
      password: formData.password,
    };

    try {
      const response = await authService.register(registerData);

      console.log("Kayıt Response:", response);

      if (response.token && response) {
        login(response.token, response.user);
        closeAuthModal();
        navigate("/");
      } else {
        closeAuthModal();
        navigate("/", {
          state: { message: "Kayıt başarılı! Şimdi giriş yapabilirsin." },
        });
      }
    } catch (err: any) {
      const status = err.response?.status;
      const message = err.response?.data?.message;

      if (status === 400) {
        setError(message || "Geçersiz kayıt bilgileri.");
      } else if (status === 409) {
        setError(
          message || "Bu e-posta veya kullanıcı adı zaten kullanılıyor.",
        );
      } else if (status === 500) {
        setError("Sunucu hatası. Lütfen daha sonra tekrar deneyin.");
      } else {
        setError(message || "Kayıt sırasında bir hata oluştu.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return { formData, error, isLoading, handleChange, handleSubmit };
};
