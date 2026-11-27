import { useState, useEffect } from "react";
import { messageService } from "../api/messageService";
import { useChat } from "../hooks/useChat";

export const useMessaging = (userId: number, activeChatPartnerId?: number) => {
  const [inbox, setInbox] = useState<any[]>([]);
  const [chatHistory, setChatHistory] = useState<any[]>([]);
  const { liveMessages, setLiveMessages, sendMessage } = useChat(userId);

  useEffect(() => {
    if (userId) messageService.getRecentChats(userId).then(setInbox);
  }, [userId]);

  useEffect(() => {
    if (userId && activeChatPartnerId) {
      messageService
        .getChatHistory(userId, activeChatPartnerId)
        .then((history) => {
          setChatHistory(history);
          setLiveMessages([]);
        });
    }
  }, [activeChatPartnerId, userId, setLiveMessages]);

  const allMessages = [
    ...chatHistory,
    ...liveMessages.filter(
      (m) =>
        (m.senderId === activeChatPartnerId && m.receiverId === userId) ||
        (m.senderId === userId && m.receiverId === activeChatPartnerId),
    ),
  ];

  return { inbox, allMessages, sendMessage, setInbox };
};
