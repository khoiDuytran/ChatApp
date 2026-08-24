import api from "@/lib/axios";

export const friendService = {
  async searchByUsername(username: string) {
    const res = await api.get(`/user/search?username=${username}`);
    return res.data.user;
  },

  async sendFriendRequest(to: string, message?: string) {
    const res = await api.post("/friend/requests", { to, message });
    return res.data.message;
  },

  async getAllFriendRequests() {
    try {
      const res = await api.get("/friend/requests");

      const { sent, received } = res.data;

      return { sent, received };
    } catch (error) {
      console.error("Error in getting getAllFriendRequests", error);
    }
  },

  async acceptRequest(requestId: string) {
    try {
      const res = await api.post(`/friend/requests/${requestId}/accept`);
      return res.data.requestAcceptBy;
    } catch (error) {
      console.error("Error in posting acceptRequest", error);
    }
  },

  async declineRequest(requestId: string) {
    try {
      await api.post(`/friend/requests/${requestId}/decline`);
    } catch (error) {
      console.error("Error in posting declineRequest", error);
    }
  },

  async getFriendList() {
    try {
      const res = await api.get("/friend");
      return res.data.friends;
    } catch (error) {
      console.error("Error in getFriendList service", error);
    }
  },
};
