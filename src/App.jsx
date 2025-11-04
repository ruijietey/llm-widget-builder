import React, { useState, useEffect } from 'react';
import WidgetList from './components/WidgetList';
import WidgetBuilder from './components/WidgetBuilder';
import './App.css';

function App() {
  const [widgets, setWidgets] = useState([]);
  const [selectedWidget, setSelectedWidget] = useState(null);
  const [view, setView] = useState('list'); // list, builder, preview

  useEffect(() => {
    fetchWidgets();
  }, []);

  const fetchWidgets = async () => {
    try {
      const response = await fetch('/api/widgets');
      const data = await response.json();
      setWidgets(data);
    } catch (error) {
      console.error('Failed to fetch widgets:', error);
    }
  };

  const handleCreateWidget = () => {
    setSelectedWidget({
      name: 'New Chat Widget',
      displayMode: 'bubble', // bubble or panel
      type: 'chat-panel', // chat-panel, chat-bubble, side-panel
      theme: {
        primaryColor: '#6366f1',
        backgroundColor: '#ffffff',
        textColor: '#1f2937',
        accentColor: '#f3f4f6',
        borderRadius: '12px',
        fontFamily: 'system-ui',
        dimensions: {
          width: '400px',
          height: '600px'
        }
      },
      branding: {
        title: 'Assistant',
        subtitle: 'We\'re here to help 24/7',
        logo: '',
        showPoweredBy: false,
        showBadge: false
      },
      behavior: {
        welcomeMessage: 'Hello! How can I help you today?',
        placeholderText: 'Type your message...',
        quickQuestionsEnabled: true,
        quickQuestions: [
          { title: 'Get Started', question: 'How do I get started?' },
          { title: 'Services', question: 'Tell me about your services' },
          { title: 'Contact Support', question: 'I need help with something' }
        ],
        quickQuestionsPosition: 'below-messages', // below-messages, above-input
        quickQuestionsSendMode: 'direct', // direct, preview
        autoOpen: false,
        position: 'bottom-right', // bottom-right, bottom-left, side-right
        showFloatingToggle: false
      },
      features: {
        fileUpload: false,
        voiceInput: false,
        typingIndicator: true,
        messageHistory: true,
        suggestedQuestions: true,
        agUiEnabled: false,
        agUiEndpoint: 'http://localhost:3002/api/ag-ui',
        agUiComponents: {
          form: true,
          card: true,
          list: true,
          status: true,
          buttons: true,
          progress: true
        }
      }
    });
    setView('builder');
  };

  const handleEditWidget = (widget) => {
    setSelectedWidget(widget);
    setView('builder');
  };

  const handleSaveWidget = async (widget) => {
    try {
      if (widget.id) {
        await fetch(`/api/widgets/${widget.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(widget)
        });
      } else {
        await fetch('/api/widgets', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(widget)
        });
      }
      await fetchWidgets();
      setView('list');
      setSelectedWidget(null);
    } catch (error) {
      console.error('Failed to save widget:', error);
    }
  };

  const handleDeleteWidget = async (id) => {
    if (!confirm('Are you sure you want to delete this widget?')) return;
    
    try {
      await fetch(`/api/widgets/${id}`, { method: 'DELETE' });
      await fetchWidgets();
    } catch (error) {
      console.error('Failed to delete widget:', error);
    }
  };

  const handleCancel = () => {
    setSelectedWidget(null);
    setView('list');
  };

  return (
    <div className="app">
      {view === 'list' && (
        <WidgetList
          widgets={widgets}
          onCreateWidget={handleCreateWidget}
          onEditWidget={handleEditWidget}
          onDeleteWidget={handleDeleteWidget}
        />
      )}
      {view === 'builder' && (
        <WidgetBuilder
          widget={selectedWidget}
          onSave={handleSaveWidget}
          onCancel={handleCancel}
        />
      )}
    </div>
  );
}

export default App;

