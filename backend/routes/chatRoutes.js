import express from 'express';
import chatService from '../services/chatService.js';
import { v4 as uuidv4 } from 'uuid';

const router = express.Router();

/**
 * POST /api/chat/message
 * Send a message and get AI response
 */
router.post('/message', async (req, res) => {
  try {
    const { message, conversationId } = req.body;

    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    // Generate new conversation ID if not provided
    const convId = conversationId || uuidv4();

    const response = await chatService.sendMessage(convId, message);

    res.json({
      success: true,
      data: response
    });
  } catch (error) {
    console.error('Error in chat route:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

/**
 * POST /api/chat/new
 * Start a new conversation
 */
router.post('/new', (req, res) => {
  const conversationId = uuidv4();
  res.json({
    success: true,
    data: { conversationId }
  });
});

/**
 * DELETE /api/chat/:conversationId
 * Clear conversation history
 */
router.delete('/:conversationId', (req, res) => {
  try {
    const { conversationId } = req.params;
    chatService.clearConversation(conversationId);
    
    res.json({
      success: true,
      message: 'Conversation cleared'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

/**
 * GET /api/chat/:conversationId/history
 * Get conversation history
 */
router.get('/:conversationId/history', (req, res) => {
  try {
    const { conversationId } = req.params;
    const history = chatService.getHistory(conversationId);
    
    res.json({
      success: true,
      data: history
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

export default router;
