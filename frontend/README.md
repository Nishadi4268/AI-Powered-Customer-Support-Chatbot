# AI-Powered Customer Support Chatbot - Frontend

A modern, responsive React frontend for an AI-powered customer support chatbot.

## Features

- 💬 Real-time chat interface
- 🎨 Modern, responsive design
- ✨ Smooth animations and transitions
- 📱 Mobile-friendly
- 🔄 Conversation management
- ⚡ Fast and lightweight

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Backend server running on port 5000

## Installation

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

## Running the Application

### Development mode:
```bash
npm run dev
```

The application will start on `http://localhost:5173`

### Build for production:
```bash
npm run build
```

### Preview production build:
```bash
npm run preview
```

## Usage

1. Ensure the backend server is running on `http://localhost:5000`
2. Open your browser and navigate to `http://localhost:5173`
3. Start chatting with the AI assistant!

## Features Overview

### Chat Interface
- Clean, intuitive messaging interface
- User messages appear on the right (blue)
- Bot messages appear on the left (gray)
- Typing indicator while waiting for response
- Auto-scroll to latest messages

### User Experience
- Welcome message on first load
- Clear chat button to start new conversation
- Error handling with user-friendly messages
- Disabled input while processing
- Smooth animations and transitions

### Responsive Design
- Works on desktop, tablet, and mobile devices
- Touch-friendly interface
- Optimized layouts for different screen sizes

## Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── ChatMessage.jsx       # Individual message component
│   │   ├── ChatMessage.css
│   │   ├── ChatWindow.jsx        # Main chat interface
│   │   └── ChatWindow.css
│   ├── services/
│   │   └── api.js                # API service layer
│   ├── App.jsx                   # Main app component
│   ├── App.css
│   └── main.jsx                  # Entry point
├── index.html
├── vite.config.js
└── package.json
```

## Configuration

### API Endpoint
The API endpoint is configured in `src/services/api.js`:
```javascript
const API_URL = 'http://localhost:5000/api';
```

### Vite Proxy
The dev server has a proxy configured in `vite.config.js` to forward `/api` requests to the backend.

## Technologies Used

- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **Axios** - HTTP client
- **CSS3** - Styling with modern features
- **ES6+** - Modern JavaScript

## Customization

### Styling
- Main app styles: `src/App.css`
- Chat window styles: `src/components/ChatWindow.css`
- Message styles: `src/components/ChatMessage.css`

### Colors
You can customize the color scheme by modifying the CSS variables or direct color values in the CSS files:
- Primary blue: `#007bff`
- User message: `#007bff`
- Bot message: `#e9ecef`
- Background gradient: `#667eea` to `#764ba2`

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT
