import React, { useState, useEffect } from "react";
import ChatWindow from "./components/ChatWindow";
import { chatAPI } from "./services/api";
import "./App.css";

function App() {
  const [messages, setMessages] = useState([]);
  const [conversationId, setConversationId] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // Initialize conversation on mount
  useEffect(() => {
    initializeConversation();
  }, []);

  const initializeConversation = async () => {
    try {
      const response = await chatAPI.createConversation();
      setConversationId(response.data.conversationId);
    } catch (err) {
      console.error("Failed to initialize conversation:", err);
      setError("Failed to start conversation. Please refresh the page.");
    }
  };

  const handleSendMessage = async (messageText) => {
    if (!conversationId) {
      setError("No active conversation. Please refresh the page.");
      return;
    }

    // Add user message to UI
    const userMessage = { text: messageText, isUser: true };
    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);
    setError(null);

    try {
      // Send message to backend
      const response = await chatAPI.sendMessage(messageText, conversationId);

      // Add bot response to UI
      const botMessage = { text: response.data.message, isUser: false };
      setMessages((prev) => [...prev, botMessage]);
    } catch (err) {
      console.error("Failed to send message:", err);
      setError("Failed to get response. Please try again.");

      // Add error message to chat
      const errorMessage = {
        text: "Sorry, I encountered an error. Please try again.",
        isUser: false
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearChat = async () => {
    if (conversationId) {
      try {
        await chatAPI.clearConversation(conversationId);
        setMessages([]);
        await initializeConversation();
      } catch (err) {
        console.error("Failed to clear conversation:", err);
      }
    }
  };

  return (
    <div className="app">
      {error && (
        <div className="error-banner">
          <span>{error}</span>
          <button onClick={() => setError(null)}>✕</button>
        </div>
      )}

      <ChatWindow
        messages={messages}
        onSendMessage={handleSendMessage}
        isLoading={isLoading}
      />

      {messages.length > 0 && (
        <button className="clear-chat-button" onClick={handleClearChat}>
          🗑️ Clear Chat
        </button>
      )}
    </div>
  );
}

export default App;
