import React from "react";
import "./ChatMessage.css";

const ChatMessage = ({ message, isUser }) => {
  return (
    <div className={`message ${isUser ? "user-message" : "bot-message"}`}>
      <div className="message-content">
        <div className="message-avatar">{isUser ? "👤" : "🤖"}</div>
        <div className="message-text">{message}</div>
      </div>
    </div>
  );
};

export default ChatMessage;
