import { useState } from "react";
import { useAuth } from "../../../features/auth/hooks/useAuth";

export function CommentInput({ onSubmit, isSubmitting }: any) {
  const [text, setText] = useState("");
  const { user } = useAuth();

  const profileImageUrl = user?.profilePicture
    ? `http://localhost:8080${user.profilePicture}`
    : null;

  return (
    <div className="p-4 bg-base-surface-50/10 border-b border-base-border-subtle">
      <div className="flex gap-3">
        {/* 🚀 Kullanıcı Avatarı */}
        <div className="w-10 h-10 rounded-full bg-base-primary/20 flex items-center justify-center overflow-hidden shrink-0 border border-base-border-subtle">
          {profileImageUrl ? (
            <img
              src={profileImageUrl}
              className="w-full h-full object-cover"
              alt=""
            />
          ) : (
            <span className="font-black text-base-primary text-sm">
              {user?.fullName?.[0].toUpperCase()}
            </span>
          )}
        </div>

        <div className="flex-1">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Neler düşünüyorsun?"
            className="w-full bg-transparent border-none focus:ring-0 focus:outline-0 text-base-text-50 text-[15px] resize-none min-h-[100px] py-2"
          />
          <div className="flex justify-end pt-2">
            <button
              onClick={async () => {
                const success = await onSubmit(text);
                if (success) setText("");
              }}
              disabled={isSubmitting || !text.trim()}
              className="bg-base-primary text-base-text-900 px-6 py-2 rounded-full text-sm font-black hover:scale-105 active:scale-95 transition-all disabled:opacity-50"
            >
              {isSubmitting ? "Gönderiliyor..." : "Yorum Yap"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
