import { config } from '../config/config.js';

class ChatService {
  constructor() {
    // Store conversation histories in memory (use a database in production)
    this.conversations = new Map();
    // Mock mode - no API costs
    this.useMockAI = true;
  }

  /**
   * Get or create conversation history
   */
  getConversation(conversationId) {
    if (!this.conversations.has(conversationId)) {
      this.conversations.set(conversationId, [
        {
          role: 'system',
          content: config.systemPrompt
        }
      ]);
    }
    return this.conversations.get(conversationId);
  }

  /**
   * Generate mock AI response
   */
  getMockResponse(userMessage) {
    const lowerMessage = userMessage.toLowerCase();
    
    // Greetings
    if (lowerMessage.match(/^(hi|hello|hey|good morning|good afternoon|good evening)/)) {
      return "Hello! 👋 Welcome to our customer support. I'm here to help you with any questions or issues you may have. How can I assist you today?";
    }
    
    // Product questions
    if (lowerMessage.includes('product') || lowerMessage.includes('feature')) {
      return "I'd be happy to help you learn more about our products! We offer a range of solutions designed to meet your needs. Could you tell me which specific product or feature you're interested in?";
    }
    
    // Pricing
    if (lowerMessage.includes('price') || lowerMessage.includes('cost') || lowerMessage.includes('payment')) {
      return "Great question about pricing! We offer flexible pricing plans to suit different needs. For the most up-to-date pricing information and to find the plan that's right for you, I recommend visiting our pricing page or speaking with our sales team. Would you like me to connect you with someone who can provide detailed pricing information?";
    }
    
    // Technical issues
    if (lowerMessage.includes('error') || lowerMessage.includes('bug') || lowerMessage.includes('not working') || lowerMessage.includes('problem')) {
      return "I'm sorry to hear you're experiencing an issue. I'd like to help resolve this for you. Can you provide me with more details about the problem? For example:\n- What were you trying to do when the issue occurred?\n- Any error messages you received?\n- When did this start happening?\n\nThis will help me assist you better.";
    }
    
    // Shipping/Delivery
    if (lowerMessage.includes('shipping') || lowerMessage.includes('delivery') || lowerMessage.includes('track')) {
      return "I can help you with shipping information! We typically process orders within 1-2 business days, and shipping times vary based on your location. If you have an order number, I can help you track your package. Do you have your order number handy?";
    }
    
    // Returns/Refunds
    if (lowerMessage.includes('return') || lowerMessage.includes('refund') || lowerMessage.includes('cancel')) {
      return "I understand you're inquiring about returns or refunds. We have a 30-day return policy for most items. To process a return:\n1. Ensure the item is in its original condition\n2. Contact our support team with your order number\n3. We'll provide you with a return label\n\nWould you like to proceed with a return?";
    }
    
    // Account issues
    if (lowerMessage.includes('account') || lowerMessage.includes('login') || lowerMessage.includes('password')) {
      return "I can help with account-related issues. Are you having trouble logging in, or do you need to reset your password? For security reasons, I'll need to verify your account. You can also use the 'Forgot Password' link on the login page to reset your password immediately.";
    }
    
    // Thank you
    if (lowerMessage.includes('thank')) {
      return "You're very welcome! I'm glad I could help. Is there anything else you'd like to know or any other way I can assist you today?";
    }
    
    // Goodbye
    if (lowerMessage.match(/(bye|goodbye|see you|thanks bye)/)) {
      return "Thank you for contacting our customer support! If you have any more questions in the future, don't hesitate to reach out. Have a great day! 😊";
    }
    
    // Default response
    return "Thank you for your message. I'm here to help you with:\n• Product information and features\n• Pricing and payment questions\n• Technical support\n• Shipping and delivery\n• Returns and refunds\n• Account issues\n\nCould you please provide more details about what you need help with?";
  }

  /**
   * Send message to AI and get response
   */
  async sendMessage(conversationId, userMessage) {
    try {
      const conversation = this.getConversation(conversationId);
      
      // Add user message to conversation history
      conversation.push({
        role: 'user',
        content: userMessage
      });

      // Simulate AI processing delay
      await new Promise(resolve => setTimeout(resolve, 500 + Math.random() * 1000));

      // Get mock AI response
      const assistantMessage = this.getMockResponse(userMessage);

      // Add assistant response to conversation history
      conversation.push({
        role: 'assistant',
        content: assistantMessage
      });

      // Keep conversation history manageable (last 20 messages + system prompt)
      if (conversation.length > 21) {
        this.conversations.set(conversationId, [
          conversation[0], // Keep system prompt
          ...conversation.slice(-20) // Keep last 20 messages
        ]);
      }

      return {
        message: assistantMessage,
        conversationId
      };
    } catch (error) {
      console.error('Error in chat service:', error);
      throw new Error('Failed to get AI response: ' + error.message);
    }
  }

  /**
   * Clear conversation history
   */
  clearConversation(conversationId) {
    this.conversations.delete(conversationId);
  }

  /**
   * Get conversation history
   */
  getHistory(conversationId) {
    const conversation = this.getConversation(conversationId);
    // Filter out system prompt
    return conversation.filter(msg => msg.role !== 'system');
  }
}

export default new ChatService();
