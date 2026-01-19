import dotenv from 'dotenv';

dotenv.config();

export const config = {
  port: process.env.PORT || 5000,
  openaiApiKey: process.env.OPENAI_API_KEY,
  frontendUrl: process.env.FRONTEND_URL || 'http://localhost:5173',
  systemPrompt: `You are a helpful and friendly customer support assistant. 
Your role is to:
- Answer customer questions clearly and concisely
- Provide helpful solutions to common problems
- Be empathetic and professional
- If you don't know something, admit it and offer to escalate to a human agent
- Keep responses conversational but professional
- Ask clarifying questions when needed`
};
