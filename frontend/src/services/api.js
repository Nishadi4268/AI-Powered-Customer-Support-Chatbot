import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

export const chatAPI = {
  /**
   * Send a message to the chatbot
   */
  sendMessage: async (message, conversationId) => {
    const response = await axios.post(`${API_URL}/chat/message`, {
      message,
      conversationId
    });
    return response.data;
  },

  /**
   * Create a new conversation
   */
  createConversation: async () => {
    const response = await axios.post(`${API_URL}/chat/new`);
    return response.data;
  },

  /**
   * Clear conversation history
   */
  clearConversation: async (conversationId) => {
    const response = await axios.delete(`${API_URL}/chat/${conversationId}`);
    return response.data;
  },

  /**
   * Get conversation history
   */
  getHistory: async (conversationId) => {
    const response = await axios.get(`${API_URL}/chat/${conversationId}/history`);
    return response.data;
  }
};
