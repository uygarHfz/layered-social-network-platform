export const MessageBubble = ({ msg, isMe }: { msg: any; isMe: boolean }) => (
  <div
    className={`flex ${isMe ? "justify-end" : "justify-start"} animate-in fade-in slide-in-from-bottom-6 duration-500`}
  >
    <div
      className={`px-6 py-3.5 max-w-[75%] md:max-w-[48%] relative rounded-[28px] ${
        isMe
          ? "bg-base-primary text-base-text-100 rounded-br-none shadow-lg"
          : "bg-base-surface-100 text-base-text-50 border border-base-border-subtle rounded-bl-none shadow-xl"
      }`}
    >
      <p className="text-[14px] leading-relaxed">{msg.content}</p>
      <span
        className={`text-[9px] block mt-1 ${isMe ? "text-base-text-500" : "text-base-text-400"}`}
      >
        {new Date(msg.sentAt).toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        })}
      </span>
    </div>
  </div>
);
