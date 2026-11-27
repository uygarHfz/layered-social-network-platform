import AuthInput from "../../../components/common/AuthInput";
import ActionButton from "../../../components/common/ActionButton";
import { useState } from "react";
import { toast } from "react-hot-toast";

function ResetPasswordForm() {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email) {
      toast.error("Lütfen e-posta adresini gir aga.");
      return;
    }

    try {
      setIsLoading(true);
      toast.success("Sıfırlama bağlantısı gönderildi! Kutunu kontrol et. 📩");
    } catch (err) {
      toast.error("Bir şeyler ters gitti, sonra tekrar dene.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <form onSubmit={handleSubmit} className="flex flex-col gap-6 w-full">
        <AuthInput
          type="email"
          placeholder="E-posta adresin"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <div className="flex flex-col gap-4">
          <ActionButton type="submit" disabled={isLoading || !email}>
            {isLoading ? (
              <div className="flex items-center gap-2 justify-center">
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>Gönderiliyor...</span>
              </div>
            ) : (
              "Sıfırlama Bağlantısı Gönder"
            )}
          </ActionButton>
        </div>
      </form>
    </>
  );
}

export default ResetPasswordForm;
