import { useState, useEffect } from "react";
import chatService from "../services/chatService";
import keycloak from "../keycloak";
import { encodeUserId } from "../utils/encodeId";
import { generateId } from "../utils/generateId";

const useChat = () => {
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [sessionId, setSessionId] = useState(null);

  // Effect to generate a session ID on initial load
  useEffect(() => {
    const userId = keycloak.tokenParsed.sub;
    const sid = `session_${encodeUserId(userId)}`;
    setSessionId(sid);

    // Initial welcome message from the bot
    const storedMessages = sessionStorage.getItem("chatMessages");
    if (storedMessages) {
      setMessages(JSON.parse(storedMessages));
    } else {
      // Initial welcome message
      setMessages([
        {
          id: `${Date.now()}`,
          text: "Hello! I'm your trading assistant. How can I help you today?",
          sender: "ai",
          timestamp: new Date(),
        },
      ]);
    }
  }, []);

  useEffect(() => {
    sessionStorage.setItem("chatMessages", JSON.stringify(messages));
  }, [messages]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const userMessage = {
      id: generateId(),
      text: inputValue,
      sender: "user",
      timestamp: new Date(),
    };
    setMessages((prevMessages) => [...prevMessages, userMessage]);
    setInputValue("");
    setIsLoading(true);

    try {
      const response = await chatService.sendMessage(
        userMessage.text,
        sessionId
      );

      const aiMessage = {
        id: generateId(),
        text:
          response.response ||
          console.log("🤖 Agent raw response (didnt work):", response),
        sender: "ai",
        timestamp: new Date(),
      };
      setMessages((prevMessages) => [...prevMessages, aiMessage]);
      if (response.session_id && response.session_id !== sessionId) {
        setSessionId(response.session_id); // Update session ID if backend changes/assigns it
      }
    } catch (error) {
      console.error("Failed to send message:", error);
      const errorMessage = {
        id: generateId(),
        text: "There was an error communicating with the agent.",
        sender: "ai",
        timestamp: new Date(),
      };
      setMessages((prevMessages) => [...prevMessages, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return {
    messages,
    inputValue,
    setInputValue,
    isLoading,
    handleSendMessage,
    sessionId,
  };
};

export default useChat;
