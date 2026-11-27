import { useEffect, useRef, useState } from "react";
import { Client } from "@stomp/stompjs";
import SockJS from "sockjs-client";
import { messageService } from "../api/messageService";

export const useChat = (currentUserId: number) => {
  const [liveMessages, setLiveMessages] = useState<any[]>([]);
  const clientRef = useRef<Client | null>(null);

  useEffect(() => {
    if (!currentUserId) return;

    const client = new Client({
      webSocketFactory: () => new SockJS("http://localhost:8080/ws"),
      reconnectDelay: 5000,
      onConnect: () => {
        console.log("WebSocket'e baglanti saglandi!");
        client.subscribe(
          `/user/${currentUserId}/queue/messages`,
          (msg: any) => {
            const newMsg = JSON.parse(msg.body);
            setLiveMessages((prev: any[]) => [...prev, newMsg]);
          },
        );
      },
      onStompError: (frame: any) => {
        console.error("Broker hatası: ", frame.headers["message"]);
      },
    });

    client.activate();
    clientRef.current = client;

    return () => {
      client.deactivate();
    };
  }, [currentUserId]);

  const sendMessage = async (receiverId: number, content: string) => {
    try {
      await messageService.sendMessage(currentUserId, receiverId, content);

      setLiveMessages((prev: any[]) => [
        ...prev,
        {
          senderId: currentUserId,
          receiverId: receiverId,
          content: content,
          sentAt: new Date().toISOString(),
        },
      ]);
    } catch (error) {
      console.error("Mesaj gönderilemedi:", error);
    }
  };

  return { liveMessages, setLiveMessages, sendMessage };
};
