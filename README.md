# Chat Widget Builder

A comprehensive backend portal for building and managing customizable chat widgets and AI assistants.

## Features

- **Visual Builder**: Drag-and-drop interface for creating chat widgets
- **Live Preview**: See changes in real-time as you customize
- **Theme Customization**: Full control over colors, fonts, and styling
- **Behavior Configuration**: Set welcome messages, positions, auto-open, and more
- **Feature Toggles**: Enable/disable file uploads, voice input, typing indicators, etc.
- **AG-UI Integration**: Dynamic UI components powered by AI agents (forms, cards, lists, buttons, etc.)
- **Quick Questions**: Configurable suggested questions for users
- **Flexible Display Modes**: Bubble widget or side panel
- **Embed Code Generator**: One-click code generation for easy website integration
- **File-based Storage**: Simple JSON storage (no database required)

## Project Structure

```
app-builder/
├── server/                      # Backend API
│   ├── index.js                # Widget management API
│   ├── ag-ui-server.js         # AG-UI backend (rule-based)
│   ├── ag-ui-openai.js         # AG-UI backend (AI-powered)
│   ├── README-AGUI.md          # AG-UI documentation
│   └── widgets.json            # Widget configurations
├── src/                        # Frontend React app
│   ├── components/
│   │   ├── WidgetList.jsx           # List all widgets
│   │   ├── WidgetBuilder.jsx        # Configuration UI
│   │   ├── ChatWidget.jsx           # Chat interface
│   │   ├── ChatWidgetContainer.jsx  # Display mode wrapper
│   │   └── DynamicComponent.jsx     # AG-UI component renderer
│   ├── App.jsx
│   └── main.jsx
├── public/
│   ├── widget.js              # Embeddable widget script
│   ├── example.html           # Bubble mode demo
│   └── example-panel.html     # Panel mode demo
├── setup-agui.sh              # AG-UI setup script
├── test-agui.sh               # AG-UI test script
└── package.json
```

## Getting Started

### Installation

```bash
npm install
```

### Development

**Option 1: Widget Builder Only**

```bash
npm run dev
```

This will start:
- Widget management API on `http://localhost:3001`
- Frontend admin portal on `http://localhost:3000`

**Option 2: Full Stack with AG-UI**

```bash
# Setup AG-UI (first time only)
./setup-agui.sh

# Start all services
npm run dev:full
```

This will start:
- Widget management API on `http://localhost:3001`
- Frontend admin portal on `http://localhost:3000`
- AG-UI backend on `http://localhost:3002`

### Individual Commands

```bash
# Widget builder services
npm run server      # Widget management API
npm run client      # Admin portal

# AG-UI backends
npm run ag-ui             # Rule-based AG-UI (no API key)
npm run ag-ui:openai      # AI-powered AG-UI (requires OpenAI key)

# Production
npm run build       # Build for production
npm run preview     # Preview production build
```

## Usage

### Creating a Widget

1. Open the admin portal at `http://localhost:3000`
2. Click "Create Widget"
3. Configure your widget across different tabs:
   - **General**: Name and type
   - **Theme**: Colors and styling
   - **Branding**: Title, subtitle, logo
   - **Behavior**: Welcome message, position, auto-open
   - **Features**: Toggle functionality
   - **Embed**: Get embed code

4. Use the live preview to see your changes
5. Click "Save Widget"

### Widget Types

- **Chat Panel**: Full-featured chat interface
- **Chat Bubble**: Minimizable floating button
- **Side Panel**: Fixed sidebar assistant

### Embedding a Widget

Once created, go to the "Embed" tab and copy the code:

```html
<script src="https://your-domain.com/widget.js"></script>
<script>
  ChatWidget.init({
    widgetId: 'YOUR_WIDGET_ID',
    apiUrl: 'https://your-domain.com/api'
  });
</script>
```

Paste this code before the closing `</body>` tag of your website.

## AG-UI Integration

### What is AG-UI?

AG-UI (Agent-User Interaction Protocol) enables AI agents to generate dynamic, interactive UI components within the chat. Instead of plain text responses, the AI can create:

- **Forms**: Collect user information (appointments, contacts, surveys)
- **Cards**: Display products, offers, or featured content
- **Lists**: Show options, features, or step-by-step guides
- **Buttons**: Present quick action choices
- **Status**: Show success/error/info messages
- **Progress**: Display loading or completion states

### Quick Start with AG-UI

1. **Setup the AG-UI backend:**
```bash
./setup-agui.sh
npm run ag-ui
```

2. **Enable in your widget:**
   - Open widget in builder
   - Go to **Features** tab
   - Enable **"AG-UI Integration"**
   - Set endpoint: `http://localhost:3002/api/ag-ui`
   - Select supported component types

3. **Test it:**
   - Send message: "I want to book an appointment"
   - See dynamic form component appear
   - Fill and submit the form

### AG-UI Backends

**Rule-Based Backend** (`ag-ui-server.js`)
- No API keys required
- Intent-based responses
- Predefined components
- Great for demos and testing

**AI-Powered Backend** (`ag-ui-openai.js`)
- Requires OpenAI API key
- Real AI understanding
- Dynamic component generation
- Best for production

See `server/README-AGUI.md` for detailed documentation.

## API Endpoints

### Widget Management API

### Get All Widgets
```
GET /api/widgets
```

### Get Single Widget
```
GET /api/widgets/:id
```

### Create Widget
```
POST /api/widgets
Body: Widget configuration object
```

### Update Widget
```
PUT /api/widgets/:id
Body: Updated widget configuration
```

### Delete Widget
```
DELETE /api/widgets/:id
```

## Widget Configuration Schema

```javascript
{
  id: string,
  name: string,
  type: 'chat-panel' | 'chat-bubble' | 'side-panel',
  theme: {
    primaryColor: string,
    backgroundColor: string,
    textColor: string,
    accentColor: string,
    borderRadius: string,
    fontFamily: string
  },
  branding: {
    title: string,
    subtitle: string,
    logo: string,
    showPoweredBy: boolean
  },
  behavior: {
    welcomeMessage: string,
    placeholderText: string,
    quickActions: array,
    autoOpen: boolean,
    position: 'bottom-right' | 'bottom-left' | 'side-right'
  },
  features: {
    fileUpload: boolean,
    voiceInput: boolean,
    typingIndicator: boolean,
    messageHistory: boolean,
    suggestedQuestions: boolean,
    agUiEnabled: boolean,
    agUiEndpoint: string,
    agUiComponents: {
      form: boolean,
      card: boolean,
      list: boolean,
      status: boolean,
      buttons: boolean,
      progress: boolean
    }
  }
}
```

## Customization

### Styling

Each component has its own CSS file in `src/components/`. Modify these to change the look and feel of the admin portal.

### Adding Features

1. Add configuration option in `WidgetBuilder.jsx`
2. Update the widget schema
3. Implement functionality in `ChatWidget.jsx`
4. Update the embeddable script in `public/widget.js`

## Deployment

### Backend

Deploy the Express server to:
- Heroku
- Railway
- DigitalOcean
- AWS/GCP/Azure

### Frontend

Build and deploy the admin portal:

```bash
npm run build
```

Deploy the `dist` folder to:
- Vercel
- Netlify
- Cloudflare Pages
- Any static hosting

### Widget Script

Host `public/widget.js` on a CDN or your server. Update the embed code with the correct URL.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Testing

### Test Widget Builder
```bash
# Start the widget builder
npm run dev

# Open http://localhost:3000
# Create a widget and test the preview
```

### Test AG-UI Backend
```bash
# Start AG-UI server
npm run ag-ui

# Run tests
./test-agui.sh

# Or manually test
curl -X POST http://localhost:3002/api/ag-ui/chat \
  -H "Content-Type: application/json" \
  -d '{"message": "I want to book an appointment"}'
```

### Test Integration
```bash
# Start everything
npm run dev:full

# 1. Create a widget in the builder
# 2. Enable AG-UI in Features tab
# 3. Set endpoint: http://localhost:3002/api/ag-ui
# 4. Test in the live preview
```

## Examples

The project includes example HTML pages:

- **`public/example.html`** - Bubble mode widget demo
- **`public/example-panel.html`** - Side panel widget demo with API controls

Open these in a browser after starting the dev server to see the widgets in action.

## Troubleshooting

### AG-UI Not Working

1. **Check server is running:**
   ```bash
   curl http://localhost:3002/api/ag-ui/health
   ```

2. **Check widget configuration:**
   - AG-UI enabled in Features tab?
   - Correct endpoint URL?
   - Component types selected?

3. **Check browser console:**
   - Look for CORS errors
   - Check network requests
   - Verify response format

### Widget Not Appearing

1. Check that all servers are running
2. Clear browser cache
3. Check browser console for errors
4. Verify widget ID and API URLs

## License

MIT

## Support

For issues and questions:
- Check `server/README-AGUI.md` for AG-UI documentation
- Review example files in `public/`
- Open an issue on GitHub
