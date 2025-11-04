# Architecture Overview

## System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     USER'S WEBSITE                          │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  <script src="widget.js">                            │   │
│  │  ChatWidget.init({ widgetId: '...' })                │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────────┐
│              ADMIN PORTAL (localhost:3000)                   │
│  ┌────────────┐  ┌──────────────┐  ┌────────────────────┐  │
│  │ Widget     │  │ Widget       │  │ Live Preview      │  │
│  │ List       │─▶│ Builder      │─▶│ (ChatWidget)      │  │
│  └────────────┘  └──────────────┘  └────────────────────┘  │
│        │              │                      │               │
│        │              │                      │               │
│        └──────────────┴──────────────────────┘               │
│                       │                                      │
└───────────────────────┼──────────────────────────────────────┘
                        │ CRUD operations
                        ▼
┌─────────────────────────────────────────────────────────────┐
│         WIDGET MANAGEMENT API (localhost:3001)               │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  Express Server                                      │   │
│  │  - GET    /api/widgets      (List all)              │   │
│  │  - GET    /api/widgets/:id  (Get one)               │   │
│  │  - POST   /api/widgets      (Create)                │   │
│  │  - PUT    /api/widgets/:id  (Update)                │   │
│  │  - DELETE /api/widgets/:id  (Delete)                │   │
│  └──────────────────────────────────────────────────────┘   │
│                       │                                      │
│                       ▼                                      │
│              widgets.json (Storage)                          │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│            AG-UI BACKEND (localhost:3002)                    │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  AG-UI Server (Rule-Based)                          │   │
│  │  - POST /api/ag-ui/chat     (Main chat)            │   │
│  │  - POST /api/ag-ui/stream   (Streaming)            │   │
│  │  - POST /api/ag-ui/submit   (Form submissions)     │   │
│  │  - POST /api/ag-ui/action   (Button actions)       │   │
│  │  - GET  /api/ag-ui/health   (Health check)         │   │
│  │                                                      │   │
│  │  Intent Detection → Component Generation            │   │
│  └──────────────────────────────────────────────────────┘   │
│                                                              │
│  OR                                                          │
│                                                              │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  AG-UI + OpenAI (localhost:3003)                    │   │
│  │  - Real AI processing with GPT-4                     │   │
│  │  - Dynamic component generation                      │   │
│  │  - Conversation history                              │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                        ▲
                        │ AG-UI Protocol
                        │
┌─────────────────────────────────────────────────────────────┐
│                    CHAT WIDGET                               │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  ChatWidget Component                                │   │
│  │  ├─ User sends message                               │   │
│  │  ├─ POST to AG-UI backend                            │   │
│  │  ├─ Receives response with component                 │   │
│  │  └─ DynamicComponent renders it                      │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
```

## Component Breakdown

### Frontend (React)

#### 1. App.jsx
- **Role:** Main application controller
- **Responsibilities:**
  - Route management (list/builder views)
  - Widget state management
  - CRUD operations coordination

#### 2. WidgetList.jsx
- **Role:** Widget dashboard
- **Displays:** All created widgets
- **Actions:** Create, Edit, Delete, Duplicate

#### 3. WidgetBuilder.jsx
- **Role:** Configuration interface
- **Tabs:**
  - General (name, display mode)
  - Theme (colors, dimensions)
  - Branding (logo, title)
  - Behavior (quick questions, positioning)
  - Features (AG-UI integration)
  - Embed (code generation)

#### 4. ChatWidget.jsx
- **Role:** Chat interface
- **Features:**
  - Message display
  - User input
  - Quick questions
  - AG-UI component rendering
  - API communication

#### 5. ChatWidgetContainer.jsx
- **Role:** Display mode wrapper
- **Modes:**
  - Bubble (expandable button)
  - Panel (side panel with collapse)
- **API:** Global ChatWidgetAPI for external control

#### 6. DynamicComponent.jsx
- **Role:** AG-UI component renderer
- **Renders:**
  - Forms (with validation)
  - Cards (with images, actions)
  - Lists (with icons)
  - Status (success/warning/error/info)
  - Buttons (action groups)
  - Progress (loading bars)

### Backend (Node.js + Express)

#### 1. server/index.js
- **Role:** Widget management API
- **Port:** 3001
- **Storage:** widgets.json (file-based)
- **Operations:** CRUD for widgets

#### 2. server/ag-ui-server.js
- **Role:** Rule-based AG-UI backend
- **Port:** 3002
- **Features:**
  - Intent detection (keywords)
  - Predefined components
  - No API keys required
  - Great for demos

**Intent Flow:**
```
User Message
    ↓
detectIntent() → booking | contact | products | status | options
    ↓
generateResponse() → { text, component }
    ↓
Return to Chat Widget
```

#### 3. server/ag-ui-openai.js
- **Role:** AI-powered AG-UI backend
- **Port:** 3003
- **Features:**
  - Real AI with GPT-4
  - Dynamic component generation
  - Conversation history
  - Requires OpenAI API key

**AI Flow:**
```
User Message + History
    ↓
OpenAI API (with AG-UI prompt)
    ↓
Parse response for [COMPONENT:type] tags
    ↓
Extract { text, component }
    ↓
Return to Chat Widget
```

## Data Flow

### 1. Widget Creation Flow

```
User clicks "Create Widget"
    ↓
App.jsx creates default config
    ↓
WidgetBuilder.jsx renders
    ↓
User modifies settings
    ↓
User clicks "Save"
    ↓
POST /api/widgets
    ↓
widgets.json updated
    ↓
WidgetList refreshes
```

### 2. AG-UI Chat Flow

```
User types message
    ↓
ChatWidget.handleSend()
    ↓
POST config.agUiEndpoint/chat
    {
      message: "I want to book",
      widgetId: "widget-123",
      conversationHistory: [...]
    }
    ↓
AG-UI Backend processes
    ↓
Returns response:
    {
      content: "I'd be happy to help...",
      component: {
        type: "form",
        data: { fields: [...] }
      }
    }
    ↓
ChatWidget adds message
    ↓
DynamicComponent renders form
    ↓
User fills form
    ↓
User submits
    ↓
POST config.agUiEndpoint/submit
    ↓
Backend processes submission
    ↓
Returns confirmation
```

### 3. Form Submission Flow

```
User fills AG-UI form
    ↓
User clicks "Submit"
    ↓
DynamicComponent.onSubmit()
    ↓
POST /api/ag-ui/submit
    {
      componentType: "booking",
      formData: { name: "...", email: "..." }
    }
    ↓
Backend processes
    ↓
Returns confirmation message with status component
    ↓
DynamicComponent renders success status
```

## Configuration Schema

### Widget Configuration

```typescript
interface Widget {
  id: string;
  name: string;
  displayMode: 'bubble' | 'panel';
  theme: {
    primaryColor: string;
    backgroundColor: string;
    textColor: string;
    accentColor: string;
    borderRadius: string;
    fontFamily: string;
    dimensions: {
      width: string;
      height: string;
    };
  };
  branding: {
    title: string;
    subtitle: string;
    logo: string;
    showPoweredBy: boolean;
  };
  behavior: {
    welcomeMessage: string;
    placeholderText: string;
    quickQuestionsEnabled: boolean;
    quickQuestions: Array<{
      title: string;
      question: string;
    }>;
    quickQuestionsPosition: 'below-messages' | 'above-input';
    quickQuestionsSendMode: 'direct' | 'preview';
    autoOpen: boolean;
    position: string;
    showFloatingToggle: boolean;
  };
  features: {
    fileUpload: boolean;
    voiceInput: boolean;
    typingIndicator: boolean;
    messageHistory: boolean;
    suggestedQuestions: boolean;
    agUiEnabled: boolean;
    agUiEndpoint: string;
    agUiComponents: {
      form: boolean;
      card: boolean;
      list: boolean;
      status: boolean;
      buttons: boolean;
      progress: boolean;
    };
  };
}
```

### AG-UI Component Schema

```typescript
interface AGUIComponent {
  type: 'form' | 'card' | 'list' | 'status' | 'buttons' | 'progress';
  data: ComponentData;
}

interface FormData {
  title: string;
  fields: Array<{
    name: string;
    label: string;
    type: 'text' | 'email' | 'date' | 'select' | 'textarea';
    required: boolean;
    placeholder?: string;
    options?: Array<{ value: string; label: string }>;
  }>;
  submitText?: string;
}

interface CardData {
  title?: string;
  description?: string;
  image?: string;
  actions?: Array<{
    label: string;
    variant: 'primary' | 'secondary';
    action?: string;
    value?: string;
  }>;
}

interface ListData {
  title?: string;
  items: Array<{
    icon?: string;
    title: string;
    description?: string;
  }>;
}

interface StatusData {
  type: 'success' | 'warning' | 'error' | 'info';
  title: string;
  message: string;
}

interface ButtonsData {
  message?: string;
  buttons: Array<{
    label: string;
    value: string;
    variant: 'primary' | 'default';
    icon?: string;
  }>;
}

interface ProgressData {
  label?: string;
  value: number;
  showValue?: boolean;
  message?: string;
}
```

## Security Considerations

### CORS
- Configure allowed origins in backend
- Default: allows all origins in development
- Production: restrict to your domains

### Data Storage
- widgets.json stores all configurations
- No sensitive data should be stored
- Use environment variables for API keys

### API Keys
- Never commit API keys to git
- Use .env files (gitignored)
- Rotate keys regularly

## Performance Optimizations

### Frontend
- React.memo for expensive components
- Lazy loading for DynamicComponents
- Debounced search/filter
- Virtual scrolling for large lists

### Backend
- In-memory caching for widgets
- Compression middleware
- Rate limiting for AG-UI endpoints
- Stream responses for long generations

## Scaling Considerations

### Horizontal Scaling
```
Load Balancer
    ↓
┌─────────┬─────────┬─────────┐
│ API #1  │ API #2  │ API #3  │
└─────────┴─────────┴─────────┘
    ↓
Shared Database (MongoDB/PostgreSQL)
```

### Database Migration
Replace widgets.json with:
- MongoDB for flexibility
- PostgreSQL for reliability
- Redis for caching

### CDN
- Serve widget.js from CDN
- Cache static assets
- Geo-distributed endpoints

## Monitoring & Logging

### Key Metrics
- Widget creation rate
- API response times
- AG-UI success rate
- Error rates by endpoint

### Logging Strategy
```javascript
[timestamp] [level] [component] message
2025-01-01 10:00:00 INFO [AG-UI] Intent detected: booking
2025-01-01 10:00:01 INFO [AG-UI] Component generated: form
2025-01-01 10:00:02 ERROR [Widget API] Failed to save widget
```

## Development Workflow

### Local Development
```bash
npm run dev:full     # All services
npm run ag-ui        # AG-UI only
npm run server       # Widget API only
npm run client       # Frontend only
```

### Testing
```bash
./test-agui.sh                    # AG-UI tests
npm test                          # Unit tests (if added)
curl http://localhost:3002/...    # Manual API tests
```

### Deployment
```bash
npm run build                # Build frontend
node server/index.js         # Production widget API
node server/ag-ui-server.js  # Production AG-UI
```

## Future Enhancements

### Planned Features
- [ ] Multi-language support
- [ ] Analytics dashboard
- [ ] A/B testing for widgets
- [ ] Custom CSS editor
- [ ] Widget templates marketplace
- [ ] Real-time collaboration
- [ ] Version history
- [ ] Widget preview on mobile

### AG-UI Enhancements
- [ ] Voice component type
- [ ] Video component type
- [ ] Calendar/scheduler component
- [ ] Payment form component
- [ ] Multi-step forms
- [ ] Conditional logic in forms
- [ ] File upload component

---

**Last Updated:** November 2025  
**Version:** 1.0.0

