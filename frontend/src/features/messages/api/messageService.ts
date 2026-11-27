import api from "../../../api/axoisInstance";

export const messageService = {
  getRecentChats: async (userId: number) => {
    const { data } = await api.get(`/api/messages/user/${userId}/recent`);
    return data;
  },

  getChatHistory: async (senderId: number, receiverId: number) => {
    const { data } = await api.get(`/api/messages/${senderId}/${receiverId}`);
    return data;
  },

  sendMessage: async (
    senderId: number,
    receiverId: number,
    content: string,
  ) => {
    const messagePayload = {
      senderId: senderId,
      receiverId: receiverId,
      content: content,
    };
    const { data } = await api.post("/api/messages/send", messagePayload);
    return data;
  },
};
