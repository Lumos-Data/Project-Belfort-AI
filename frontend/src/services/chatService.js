// src/services/chatService.js
import api from "../api"; // uses axios with token interceptor

const chatService = {
  sendMessage: async (message, sessionId) => {
    try {
      const response = await api.post("/chat", {
        message,
        session_id: sessionId,
      });

      return response.data;
    } catch (error) {
      console.error("❌ Error sending message:", error);

      const apiMessage =
        error.response?.data?.error || `HTTP ${error.response?.status || 500}`;

      return {
        session_id: sessionId,
        user_input: message,
        api_response: `Error: Could not connect to the agent. ${apiMessage}`,
        parsed_command: null,
      };
    }
  },
};

export default chatService;
