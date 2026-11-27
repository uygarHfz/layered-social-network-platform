import { useState, useEffect, useRef, useContext } from "react";
import { AuthContext } from "../../features/auth/context/AuthContext";
import { useLocation } from "react-router-dom";
import { PaperAirplaneIcon } from "@heroicons/react/24/outline";
import { useMessaging } from "../../features/messages/hooks/useMessaging";
import { ChatInbox } from "../../features/messages/components/ChatInbox";
import { MessageBubble } from "../../features/messages/components/MessageBubble";

export const Messages = () => {
  const { user } = useContext(AuthContext) as any;
  const location = useLocation();
  const [activeChat, setActiveChat] = useState<any>(
    location.state?.selectedUser || null,
  );
  const [messageText, setMessageText] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const { inbox, allMessages, sendMessage } = useMessaging(
    user?.id,
    activeChat?.userId,
  );

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [allMessages]);

  const handleSend = () => {
    if (!messageText.trim() || !activeChat) return;
    sendMessage(activeChat.userId, messageText);
    setMessageText("");
  };

  return (
    <div className="flex flex-col h-screen bg-base-bg border-x border-base-border-subtle">
      <ChatInbox
        inbox={inbox}
        activeChatId={activeChat?.userId}
        onSelect={setActiveChat}
      />

      <div className="flex-1 flex flex-col relative overflow-hidden bg-base-bg">
        {activeChat ? (
          <>
            <div className="flex-1 overflow-y-auto p-8 space-y-8 custom-scrollbar pb-36">
              <div className="flex items-center justify-center gap-4 py-4 opacity-20">
                <span className="text-[10px] font-black text-base-text-50 uppercase italic tracking-widest">
                  Sohbetin Başı
                </span>
              </div>

              {allMessages.map((msg, index) => (
                <MessageBubble
                  key={index}
                  msg={msg}
                  isMe={msg.senderId === user?.id}
                />
              ))}
              <div ref={messagesEndRef} />
            </div>

            <div className="absolute bottom-0 left-0 w-full p-8 bg-linear-to-t from-base-bg via-base-bg/95 to-transparent">
              <div className="flex items-center space-x-4 bg-base-surface-50 p-2 border border-base-border-subtle focus-within:border-base-primary transition-all duration-500 rounded-2xl">
                <input
                  type="text"
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSend()}
                  placeholder="Mesajını yaz..."
                  className="flex-1 bg-transparent border-none outline-none text-base-text-50 text-sm p-2"
                />
                <button
                  onClick={handleSend}
                  className="bg-base-primary text-base-text-50 p-3 rounded-xl hover:scale-105 transition-transform"
                >
                  <PaperAirplaneIcon className="w-5 h-5" />
                </button>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center opacity-30 italic">
            <p className="text-[10px] font-black uppercase tracking-widest">
              Bir sohbet seç ve mesajlaşmaya başla
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Messages;
