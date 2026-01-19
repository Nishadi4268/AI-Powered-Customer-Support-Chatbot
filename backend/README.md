# AI-Powered Customer Support Chatbot - Backend

A Node.js/Express backend API for an AI-powered customer support chatbot using OpenAI's GPT-3.5.

## Features

- 🤖 OpenAI GPT-3.5 integration for intelligent responses
- 💬 Conversation history management
- 🔄 RESTful API endpoints
- 🌐 CORS enabled for frontend integration
- 📝 In-memory conversation storage (easily upgradable to database)

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- OpenAI API key

## Installation

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend directory:
```bash
cp .env.example .env
```

4. Edit `.env` and add your OpenAI API key:
```env
PORT=5000
OPENAI_API_KEY=your_actual_openai_api_key_here
FRONTEND_URL=http://localhost:5173
```

## Running the Server

### Development mode (with auto-reload):
```bash
npm run dev
```

### Production mode:
```bash
npm start
```

The server will start on `http://localhost:5000`

## API Endpoints

### Health Check
- **GET** `/health`
  - Returns server health status

### Chat Endpoints

#### Send Message
- **POST** `/api/chat/message`
- Body:
```json
{
  "message": "Hello, I need help",
  "conversationId": "optional-conversation-id"
}
```
- Response:
```json
{
  "success": true,
  "data": {
    "message": "AI response here",
    "conversationId": "conversation-id"
  }
}
```

#### Create New Conversation
- **POST** `/api/chat/new`
- Response:
```json
{
  "success": true,
  "data": {
    "conversationId": "new-conversation-id"
  }
}
```

#### Clear Conversation
- **DELETE** `/api/chat/:conversationId`

#### Get Conversation History
- **GET** `/api/chat/:conversationId/history`

## Project Structure

```
backend/
├── config/
│   └── config.js          # Configuration settings
├── routes/
│   └── chatRoutes.js      # API route handlers
├── services/
│   └── chatService.js     # OpenAI integration logic
├── .env.example           # Environment variables template
├── .gitignore
├── package.json
└── server.js              # Main server file
```

## Environment Variables

- `PORT` - Server port (default: 5000)
- `OPENAI_API_KEY` - Your OpenAI API key (required)
- `FRONTEND_URL` - Frontend URL for CORS (default: http://localhost:5173)

## Technologies Used

- **Express.js** - Web framework
- **OpenAI SDK** - AI integration
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variable management
- **UUID** - Unique conversation ID generation

## Notes

- Conversation histories are stored in memory. For production, implement database storage.
- The system prompt can be customized in `config/config.js`
- Conversation history is limited to last 20 messages to manage token usage

## License

MIT
