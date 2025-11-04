const express = require('express');
const cors = require('cors');
const OpenAI = require('openai');

const app = express();
const PORT = 3002;

// Middleware
app.use(cors());
app.use(express.json());

// Initialize OpenAI (you can swap with other providers)
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || 'your-api-key-here'
});

/**
 * AG-UI Protocol Handler
 * Processes messages and returns AG-UI compatible responses with dynamic components
 */

// Component generation functions
const componentGenerators = {
  // Generate a form component
  createForm: (title, fields) => ({
    type: 'form',
    data: {
      title,
      fields,
      submitText: 'Submit'
    }
  }),

  // Generate a card component
  createCard: (title, description, image, actions) => ({
    type: 'card',
    data: {
      title,
      description,
      image,
      actions
    }
  }),

  // Generate a list component
  createList: (title, items) => ({
    type: 'list',
    data: {
      title,
      items
    }
  }),

  // Generate a status component
  createStatus: (type, title, message) => ({
    type: 'status',
    data: {
      type, // success, warning, error, info
      title,
      message
    }
  }),

  // Generate button group
  createButtons: (message, buttons) => ({
    type: 'buttons',
    data: {
      message,
      buttons
    }
  }),

  // Generate progress bar
  createProgress: (label, value) => ({
    type: 'progress',
    data: {
      label,
      value,
      showValue: true
    }
  })
};

// Intent detection - determines what component to generate
function detectIntent(message) {
  const lowerMessage = message.toLowerCase();
  
  if (lowerMessage.includes('book') || lowerMessage.includes('appointment') || lowerMessage.includes('schedule')) {
    return 'booking';
  }
  if (lowerMessage.includes('contact') || lowerMessage.includes('support') || lowerMessage.includes('help')) {
    return 'contact';
  }
  if (lowerMessage.includes('product') || lowerMessage.includes('buy') || lowerMessage.includes('purchase')) {
    return 'products';
  }
  if (lowerMessage.includes('status') || lowerMessage.includes('track') || lowerMessage.includes('order')) {
    return 'status';
  }
  if (lowerMessage.includes('choose') || lowerMessage.includes('select') || lowerMessage.includes('option')) {
    return 'options';
  }
  
  return 'general';
}

// Generate response with appropriate component
function generateResponse(intent, userMessage) {
  const responses = {
    booking: {
      text: "I'd be happy to help you book an appointment. Please fill out this form:",
      component: componentGenerators.createForm(
        'Book an Appointment',
        [
          { name: 'name', label: 'Full Name', type: 'text', required: true, placeholder: 'John Doe' },
          { name: 'email', label: 'Email', type: 'email', required: true, placeholder: 'john@example.com' },
          { name: 'date', label: 'Preferred Date', type: 'date', required: true },
          { 
            name: 'time', 
            label: 'Preferred Time', 
            type: 'select', 
            required: true,
            options: [
              { value: '09:00', label: '9:00 AM' },
              { value: '10:00', label: '10:00 AM' },
              { value: '14:00', label: '2:00 PM' },
              { value: '16:00', label: '4:00 PM' }
            ]
          },
          { name: 'notes', label: 'Additional Notes', type: 'textarea', placeholder: 'Any specific requirements?' }
        ]
      )
    },

    contact: {
      text: "Let me help you get in touch with our support team:",
      component: componentGenerators.createForm(
        'Contact Support',
        [
          { name: 'name', label: 'Your Name', type: 'text', required: true },
          { name: 'email', label: 'Email Address', type: 'email', required: true },
          { 
            name: 'category', 
            label: 'Issue Category', 
            type: 'select', 
            required: true,
            options: [
              { value: 'technical', label: 'Technical Issue' },
              { value: 'billing', label: 'Billing Question' },
              { value: 'general', label: 'General Inquiry' }
            ]
          },
          { name: 'message', label: 'Your Message', type: 'textarea', required: true, placeholder: 'Describe your issue...' }
        ]
      )
    },

    products: {
      text: "Here are some of our featured products:",
      component: componentGenerators.createList(
        'Featured Products',
        [
          {
            icon: '💼',
            title: 'Business Plan - $99/month',
            description: 'Perfect for small businesses. Includes all essential features and 24/7 support.'
          },
          {
            icon: '🚀',
            title: 'Enterprise Plan - $299/month',
            description: 'For large organizations. Unlimited users, advanced analytics, and dedicated support.'
          },
          {
            icon: '⭐',
            title: 'Starter Plan - $29/month',
            description: 'Great for individuals and freelancers. Basic features to get you started.'
          }
        ]
      )
    },

    status: {
      text: "Let me check the status for you:",
      component: componentGenerators.createStatus(
        'info',
        'Processing',
        'Your request is being processed. This usually takes 2-3 minutes.'
      )
    },

    options: {
      text: "How would you like to proceed?",
      component: componentGenerators.createButtons(
        'Choose an option:',
        [
          { label: '📞 Call Us', value: 'call', variant: 'primary', icon: '📞' },
          { label: '💬 Live Chat', value: 'chat', variant: 'primary', icon: '💬' },
          { label: '📧 Email', value: 'email', variant: 'default', icon: '📧' },
          { label: '❓ FAQ', value: 'faq', variant: 'default', icon: '❓' }
        ]
      )
    },

    general: {
      text: "I understand you're asking about: " + userMessage + ". How can I assist you further?",
      component: componentGenerators.createButtons(
        'What would you like to do?',
        [
          { label: '📅 Book Appointment', value: 'book', variant: 'primary' },
          { label: '🛍️ View Products', value: 'products', variant: 'primary' },
          { label: '📞 Contact Support', value: 'contact', variant: 'default' }
        ]
      )
    }
  };

  return responses[intent] || responses.general;
}

// Main AG-UI chat endpoint
app.post('/api/ag-ui/chat', async (req, res) => {
  try {
    const { message, conversationId, widgetId } = req.body;

    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    console.log(`[AG-UI] Received message: "${message}" from widget: ${widgetId}`);

    // Detect intent and generate response
    const intent = detectIntent(message);
    console.log(`[AG-UI] Detected intent: ${intent}`);

    const response = generateResponse(intent, message);

    // Return AG-UI compatible response
    res.json({
      id: Date.now().toString(),
      type: 'bot',
      content: response.text,
      component: response.component,
      timestamp: new Date().toISOString(),
      sender: 'AI Agent'
    });

  } catch (error) {
    console.error('[AG-UI] Error:', error);
    res.status(500).json({
      error: 'Internal server error',
      message: error.message
    });
  }
});

// Streaming endpoint for real-time responses
app.post('/api/ag-ui/stream', async (req, res) => {
  try {
    const { message, conversationId } = req.body;

    // Set headers for SSE (Server-Sent Events)
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');

    // Send initial message
    res.write(`data: ${JSON.stringify({ type: 'start' })}\n\n`);

    // Simulate streaming response
    const intent = detectIntent(message);
    const response = generateResponse(intent, message);

    // Stream text gradually
    const words = response.text.split(' ');
    for (let i = 0; i < words.length; i++) {
      res.write(`data: ${JSON.stringify({ 
        type: 'token', 
        content: words[i] + ' ' 
      })}\n\n`);
      await new Promise(resolve => setTimeout(resolve, 50));
    }

    // Send component if available
    if (response.component) {
      res.write(`data: ${JSON.stringify({ 
        type: 'component', 
        component: response.component 
      })}\n\n`);
    }

    // End stream
    res.write(`data: ${JSON.stringify({ type: 'end' })}\n\n`);
    res.end();

  } catch (error) {
    console.error('[AG-UI Stream] Error:', error);
    res.write(`data: ${JSON.stringify({ type: 'error', message: error.message })}\n\n`);
    res.end();
  }
});

// Handle form submissions from dynamic components
app.post('/api/ag-ui/submit', async (req, res) => {
  try {
    const { componentType, formData, widgetId } = req.body;

    console.log(`[AG-UI] Form submission:`, { componentType, formData, widgetId });

    // Process the form data (save to database, send email, etc.)
    // For demo, we'll just acknowledge receipt

    let responseMessage = '';
    let component = null;

    if (componentType === 'booking') {
      responseMessage = `Great! I've received your appointment request for ${formData.date} at ${formData.time}. We'll send a confirmation to ${formData.email} shortly.`;
      component = componentGenerators.createStatus(
        'success',
        'Appointment Requested',
        'You will receive a confirmation email within 5 minutes.'
      );
    } else if (componentType === 'contact') {
      responseMessage = `Thank you for contacting us! We've received your message and will respond to ${formData.email} within 24 hours.`;
      component = componentGenerators.createStatus(
        'success',
        'Message Sent',
        'Our support team will get back to you soon.'
      );
    } else {
      responseMessage = 'Thank you! Your information has been submitted successfully.';
      component = componentGenerators.createStatus('success', 'Submitted', 'We have received your information.');
    }

    res.json({
      id: Date.now().toString(),
      type: 'bot',
      content: responseMessage,
      component: component,
      timestamp: new Date().toISOString(),
      sender: 'AI Agent'
    });

  } catch (error) {
    console.error('[AG-UI Submit] Error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Handle button/action clicks from dynamic components
app.post('/api/ag-ui/action', async (req, res) => {
  try {
    const { action, value, widgetId } = req.body;

    console.log(`[AG-UI] Action triggered:`, { action, value, widgetId });

    // Route to appropriate handler based on action
    let response = generateResponse(value || action, '');

    res.json({
      id: Date.now().toString(),
      type: 'bot',
      content: response.text,
      component: response.component,
      timestamp: new Date().toISOString(),
      sender: 'AI Agent'
    });

  } catch (error) {
    console.error('[AG-UI Action] Error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Health check endpoint
app.get('/api/ag-ui/health', (req, res) => {
  res.json({
    status: 'healthy',
    protocol: 'AG-UI',
    version: '1.0.0',
    timestamp: new Date().toISOString()
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`
╔═══════════════════════════════════════╗
║  AG-UI Backend Server                 ║
║  Status: Running ✓                    ║
║  Port: ${PORT}                         ║
║  Protocol: AG-UI v1.0                 ║
╚═══════════════════════════════════════╝

Available Endpoints:
  POST   /api/ag-ui/chat      - Main chat endpoint
  POST   /api/ag-ui/stream    - Streaming responses
  POST   /api/ag-ui/submit    - Form submissions
  POST   /api/ag-ui/action    - Component actions
  GET    /api/ag-ui/health    - Health check

Ready to accept AG-UI requests!
  `);
});

module.exports = app;

