/**
 * AG-UI + OpenAI Integration
 * Advanced backend with real AI processing using OpenAI
 */

const express = require('express');
const cors = require('cors');
const OpenAI = require('openai');

const app = express();
const PORT = 3003;

app.use(cors());
app.use(express.json());

// Initialize OpenAI
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || 'your-api-key-here'
});

// System prompt that teaches AI to use AG-UI components
const SYSTEM_PROMPT = `You are a helpful AI assistant with the ability to generate interactive UI components.

When appropriate, you can include component specifications in your responses using this format:

[COMPONENT:type]
{json specification}
[/COMPONENT]

Available component types and their specifications:

1. FORM - Use when collecting information
{
  "title": "Form Title",
  "fields": [
    {"name": "field1", "label": "Field Label", "type": "text|email|date|select|textarea", "required": true}
  ]
}

2. CARD - Use when displaying products, offers, or featured content
{
  "title": "Title",
  "description": "Description text",
  "image": "image_url",
  "actions": [{"label": "Button Text", "variant": "primary|secondary"}]
}

3. LIST - Use when showing options, steps, or features
{
  "title": "List Title",
  "items": [
    {"icon": "emoji", "title": "Item Title", "description": "Item description"}
  ]
}

4. STATUS - Use when showing success, errors, or updates
{
  "type": "success|warning|error|info",
  "title": "Status Title",
  "message": "Status message"
}

5. BUTTONS - Use when presenting choices
{
  "message": "Question or prompt",
  "buttons": [
    {"label": "Button Text", "value": "action_value", "variant": "primary|default", "icon": "emoji"}
  ]
}

6. PROGRESS - Use when showing progress or loading
{
  "label": "Progress Label",
  "value": 75
}

Examples:
- User asks to book appointment → Use FORM component
- User asks about products → Use LIST or CARD components
- User completes action → Use STATUS component
- User needs to make choice → Use BUTTONS component

Keep your text responses natural and conversational. Include components only when they enhance the user experience.`;

// Parse AI response for components
function parseAIResponse(text) {
  const componentRegex = /\[COMPONENT:(\w+)\]([\s\S]*?)\[\/COMPONENT\]/g;
  let match;
  let component = null;
  let cleanText = text;

  while ((match = componentRegex.exec(text)) !== null) {
    const [fullMatch, type, jsonStr] = match;
    try {
      const data = JSON.parse(jsonStr.trim());
      component = { type: type.toLowerCase(), data };
      cleanText = cleanText.replace(fullMatch, '').trim();
    } catch (e) {
      console.error('Failed to parse component JSON:', e);
    }
  }

  return { text: cleanText, component };
}

// Main chat endpoint with OpenAI
app.post('/api/ag-ui/chat', async (req, res) => {
  try {
    const { message, conversationHistory = [], widgetId } = req.body;

    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    console.log(`[AG-UI OpenAI] Processing: "${message}"`);

    // Build conversation history
    const messages = [
      { role: 'system', content: SYSTEM_PROMPT },
      ...conversationHistory.map(msg => ({
        role: msg.type === 'user' ? 'user' : 'assistant',
        content: msg.content
      })),
      { role: 'user', content: message }
    ];

    // Call OpenAI
    const completion = await openai.chat.completions.create({
      model: 'gpt-4-turbo-preview',
      messages: messages,
      temperature: 0.7,
      max_tokens: 1000
    });

    const aiResponse = completion.choices[0].message.content;
    const { text, component } = parseAIResponse(aiResponse);

    console.log(`[AG-UI OpenAI] Response generated${component ? ' with component' : ''}`);

    res.json({
      id: Date.now().toString(),
      type: 'bot',
      content: text,
      component: component,
      timestamp: new Date().toISOString(),
      sender: 'AI Agent',
      model: 'gpt-4'
    });

  } catch (error) {
    console.error('[AG-UI OpenAI] Error:', error);
    res.status(500).json({
      error: 'Failed to process request',
      message: error.message
    });
  }
});

// Streaming endpoint with OpenAI
app.post('/api/ag-ui/stream', async (req, res) => {
  try {
    const { message, conversationHistory = [] } = req.body;

    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');

    const messages = [
      { role: 'system', content: SYSTEM_PROMPT },
      ...conversationHistory.map(msg => ({
        role: msg.type === 'user' ? 'user' : 'assistant',
        content: msg.content
      })),
      { role: 'user', content: message }
    ];

    // Stream from OpenAI
    const stream = await openai.chat.completions.create({
      model: 'gpt-4-turbo-preview',
      messages: messages,
      temperature: 0.7,
      stream: true
    });

    res.write(`data: ${JSON.stringify({ type: 'start' })}\n\n`);

    let fullResponse = '';

    for await (const chunk of stream) {
      const content = chunk.choices[0]?.delta?.content || '';
      if (content) {
        fullResponse += content;
        res.write(`data: ${JSON.stringify({ 
          type: 'token', 
          content: content 
        })}\n\n`);
      }
    }

    // Check for components in the full response
    const { component } = parseAIResponse(fullResponse);
    if (component) {
      res.write(`data: ${JSON.stringify({ 
        type: 'component', 
        component: component 
      })}\n\n`);
    }

    res.write(`data: ${JSON.stringify({ type: 'end' })}\n\n`);
    res.end();

  } catch (error) {
    console.error('[AG-UI OpenAI Stream] Error:', error);
    res.write(`data: ${JSON.stringify({ type: 'error', message: error.message })}\n\n`);
    res.end();
  }
});

app.listen(PORT, () => {
  console.log(`
╔═══════════════════════════════════════╗
║  AG-UI + OpenAI Backend               ║
║  Status: Running ✓                    ║
║  Port: ${PORT}                         ║
║  Model: GPT-4 Turbo                   ║
╚═══════════════════════════════════════╝

Features:
  ✓ Real AI processing with OpenAI
  ✓ Dynamic component generation
  ✓ Streaming responses
  ✓ Conversation history

Endpoints:
  POST   /api/ag-ui/chat      - AI chat with components
  POST   /api/ag-ui/stream    - Streaming AI responses

Ready for AG-UI requests!
  `);
});

module.exports = app;

