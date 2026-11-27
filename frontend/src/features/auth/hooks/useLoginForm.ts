import { useNavigate } from "react-router-dom";
import { useAuth } from "./useAuth";
import { authService } from "../api/authService";
import { useState } from "react";

export const useLoginForm = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (error) setError("");
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      setError("Lütfen tüm alanları doldurun.");
      return;
    }

    setError("");
    setIsLoading(true);

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError("Geçerli bir e-posta adresi girin.");
      setIsLoading(false);
      return;
    }

    try {
      const response = await authService.login(formData);

      if (response && response.token) {
        const userData = response.user || response;
        login(response.token, userData);
        navigate("/");
      } else {
        setError("Giriş başarısız. Bilgilerini kontrol et.");
      }
    } catch (err: any) {
      const backendMessage = err.response?.data?.message;
      const status = err.response?.status;

      if (status === 401) {
        setError("Geçersiz e-posta veya şifre.");
      } else if (status === 404) {
        setError("Kullanıcı bulunamadı.");
      } else if (status === 500) {
        setError("Sunucu hatası. Lütfen daha sonra tekrar deneyin.");
      } else {
        setError(backendMessage || "Giriş sırasında bir hata oluştu.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return { formData, error, isLoading, handleChange, handleSubmit };
};
