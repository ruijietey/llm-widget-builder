# AG-UI Backend Integration

AG-UI compatible backend servers for your chat widget builder.

## Overview

We provide two backend options:

1. **`ag-ui-server.js`** - Rule-based backend with predefined components
2. **`ag-ui-openai.js`** - AI-powered backend using OpenAI GPT-4

## Quick Start

### Option 1: Rule-Based Backend (No API Keys Required)

```bash
# Start the rule-based server
node server/ag-ui-server.js
```

Server runs on: `http://localhost:3002`

### Option 2: AI-Powered Backend (Requires OpenAI API Key)

```bash
# Set up environment
cp server/.env.example server/.env
# Edit .env and add your OPENAI_API_KEY

# Install OpenAI package
npm install openai

# Start the AI server
node server/ag-ui-openai.js
```

Server runs on: `http://localhost:3003`

## API Endpoints

### Chat Endpoint
```http
POST /api/ag-ui/chat
Content-Type: application/json

{
  "message": "I want to book an appointment",
  "widgetId": "widget-123",
  "conversationHistory": []
}
```

**Response:**
```json
{
  "id": "1234567890",
  "type": "bot",
  "content": "I'd be happy to help you book an appointment.",
  "component": {
    "type": "form",
    "data": {
      "title": "Book an Appointment",
      "fields": [...]
    }
  },
  "timestamp": "2025-01-01T00:00:00Z",
  "sender": "AI Agent"
}
```

### Streaming Endpoint
```http
POST /api/ag-ui/stream
Content-Type: application/json

{
  "message": "Tell me about your products",
  "conversationHistory": []
}
```

Returns Server-Sent Events (SSE) stream.

### Form Submission
```http
POST /api/ag-ui/submit
Content-Type: application/json

{
  "componentType": "booking",
  "formData": {
    "name": "John Doe",
    "email": "john@example.com",
    "date": "2025-01-15"
  },
  "widgetId": "widget-123"
}
```

### Action Handler
```http
POST /api/ag-ui/action
Content-Type: application/json

{
  "action": "button_click",
  "value": "products",
  "widgetId": "widget-123"
}
```

## Configuration in Widget Builder

1. Open your widget in the builder
2. Go to **Features** tab
3. Scroll to **AG-UI Integration**
4. Enable **"Enable AG-UI Protocol"**
5. Set **AG-UI Endpoint**:
   - Rule-based: `http://localhost:3002/api/ag-ui`
   - AI-powered: `http://localhost:3003/api/ag-ui`

## Component Types

### 1. Form Component
```javascript
{
  type: 'form',
  data: {
    title: 'Contact Us',
    fields: [
      { name: 'email', label: 'Email', type: 'email', required: true }
    ],
    submitText: 'Submit'
  }
}
```

### 2. Card Component
```javascript
{
  type: 'card',
  data: {
    title: 'Premium Plan',
    description: '$99/month',
    image: 'https://...',
    actions: [{ label: 'Buy Now', variant: 'primary' }]
  }
}
```

### 3. List Component
```javascript
{
  type: 'list',
  data: {
    title: 'Features',
    items: [
      { icon: '✓', title: 'Feature 1', description: '...' }
    ]
  }
}
```

### 4. Status Component
```javascript
{
  type: 'status',
  data: {
    type: 'success', // success|warning|error|info
    title: 'Success',
    message: 'Your request was processed'
  }
}
```

### 5. Button Group Component
```javascript
{
  type: 'buttons',
  data: {
    message: 'Choose an option:',
    buttons: [
      { label: 'Option 1', value: 'opt1', variant: 'primary' }
    ]
  }
}
```

### 6. Progress Component
```javascript
{
  type: 'progress',
  data: {
    label: 'Processing...',
    value: 75,
    showValue: true
  }
}
```

## Customization

### Adding New Intent Detection

Edit `ag-ui-server.js`:

```javascript
function detectIntent(message) {
  const lowerMessage = message.toLowerCase();
  
  // Add your custom intent
  if (lowerMessage.includes('pricing')) {
    return 'pricing';
  }
  
  // ... existing intents
}

// Add response handler
function generateResponse(intent, userMessage) {
  const responses = {
    pricing: {
      text: "Here are our pricing plans:",
      component: componentGenerators.createList(...)
    },
    // ... existing responses
  };
}
```

### Integrating with Other AI Providers

For Anthropic Claude:

```javascript
const Anthropic = require('@anthropic-ai/sdk');
const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY
});

const message = await anthropic.messages.create({
  model: 'claude-3-opus-20240229',
  max_tokens: 1024,
  messages: [{ role: 'user', content: userMessage }]
});
```

## Production Deployment

### Environment Variables

```bash
OPENAI_API_KEY=sk-...
NODE_ENV=production
ALLOWED_ORIGINS=https://yourdomain.com
PORT=3002
```

### With Docker

```dockerfile
FROM node:18
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY server/ ./server/
CMD ["node", "server/ag-ui-server.js"]
EXPOSE 3002
```

### With PM2

```bash
pm2 start server/ag-ui-server.js --name ag-ui-backend
pm2 startup
pm2 save
```

## Testing

### Using curl

```bash
# Test chat endpoint
curl -X POST http://localhost:3002/api/ag-ui/chat \
  -H "Content-Type: application/json" \
  -d '{"message": "I want to book an appointment", "widgetId": "test"}'

# Test health check
curl http://localhost:3002/api/ag-ui/health
```

### Using the Widget

1. Start the backend: `node server/ag-ui-server.js`
2. Start the frontend: `npm run dev`
3. Create a widget and enable AG-UI
4. Test different messages to trigger components

## Troubleshooting

**CORS Errors:**
- Check `ALLOWED_ORIGINS` in `.env`
- Verify the endpoint URL in widget settings

**OpenAI API Errors:**
- Verify `OPENAI_API_KEY` is set correctly
- Check API quota and billing

**Components Not Rendering:**
- Verify component structure matches the schema
- Check browser console for errors
- Ensure AG-UI is enabled in widget settings

## Support

For issues or questions:
- Check the [AG-UI Protocol docs](https://github.com/ag-ui-protocol/ag-ui)
- Review example responses in the code
- Test with the rule-based server first

## License

MIT

