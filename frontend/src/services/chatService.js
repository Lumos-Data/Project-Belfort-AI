const chatService = {
    sendMessage: async (message, sessionId) => {
      try {
        const response = await fetch('/api/agent/chat', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${localStorage.getItem("accessToken")}`,
          },
          body: JSON.stringify({ message }),
        });
        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
        }
        return await response.json();
      } catch (error) {
        console.error("Error sending message:", error);
        // Simulate an error response structure similar to the backend for consistency
        return {
          session_id: sessionId,
          user_input: message,
          api_response: `Error: Could not connect to the agent. ${error.message}`,
          parsed_command: null,
        };
      }
    },
};

export default chatService;