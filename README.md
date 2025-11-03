# Chat Widget Builder

A comprehensive backend portal for building and managing customizable chat widgets and AI assistants.

## Features

- **Visual Builder**: Drag-and-drop interface for creating chat widgets
- **Live Preview**: See changes in real-time as you customize
- **Theme Customization**: Full control over colors, fonts, and styling
- **Behavior Configuration**: Set welcome messages, positions, auto-open, and more
- **Feature Toggles**: Enable/disable file uploads, voice input, typing indicators, etc.
- **Embed Code Generator**: One-click code generation for easy website integration
- **File-based Storage**: Simple JSON storage (no database required)

## Project Structure

```
app-builder/
├── server/              # Backend API
│   ├── index.js        # Express server
│   └── widgets.json    # Widget configurations
├── src/                # Frontend React app
│   ├── components/
│   │   ├── WidgetList.jsx      # List all widgets
│   │   ├── WidgetBuilder.jsx   # Configuration UI
│   │   └── ChatWidget.jsx      # Preview component
│   ├── App.jsx
│   └── main.jsx
├── public/
│   └── widget.js       # Embeddable widget script
└── package.json
```

## Getting Started

### Installation

```bash
npm install
```

### Development

Run both the backend server and frontend dev server:

```bash
npm run dev
```

This will start:
- Backend API on `http://localhost:3001`
- Frontend on `http://localhost:3000`

### Individual Commands

```bash
# Run backend only
npm run server

# Run frontend only
npm run client

# Build for production
npm run build

# Preview production build
npm run preview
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

## API Endpoints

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
    suggestedQuestions: boolean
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

## License

MIT

## Support

For issues and questions, please open an issue on GitHub.

# llm-widget-builder
