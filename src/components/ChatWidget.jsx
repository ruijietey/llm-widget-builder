import React, { useState, useRef, useEffect } from 'react';
import { Send, Paperclip, Smile, ChevronLeft, ChevronDown, X, Minimize2 } from 'lucide-react';
import DynamicComponent from './DynamicComponent';
import './ChatWidget.css';

function ChatWidget({ config, onClose }) {
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'bot',
      content: config.behavior?.welcomeMessage || 'Hello! How can I help you today?',
      timestamp: new Date(),
      sender: 'AI Agent'
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showEscalation, setShowEscalation] = useState(false);
  const [showContactForm, setShowContactForm] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (messageText = inputValue) => {
    if (!messageText.trim()) return;

    const newMessage = {
      id: Date.now(),
      type: 'user',
      content: messageText,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, newMessage]);
    setInputValue('');

    // Show typing indicator
    if (config.features?.typingIndicator) {
      setIsTyping(true);
    }

    // Check if AG-UI is enabled
    if (config.features?.agUiEnabled && config.features?.agUiEndpoint) {
      try {
        const response = await fetch(`${config.features.agUiEndpoint}/chat`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            message: messageText,
            widgetId: config.id || 'preview',
            conversationHistory: messages.slice(-10) // Send last 10 messages for context
          })
        });

        if (!response.ok) {
          throw new Error('Failed to get response from AG-UI');
        }

        const data = await response.json();
        
        setIsTyping(false);
        const botMessage = {
          id: data.id || Date.now() + 1,
          type: 'bot',
          content: data.content,
          timestamp: new Date(data.timestamp || Date.now()),
          sender: data.sender || 'AI Agent',
          component: data.component // AG-UI component
        };
        setMessages(prev => [...prev, botMessage]);

      } catch (error) {
        console.error('AG-UI Error:', error);
        setIsTyping(false);
        const errorMessage = {
          id: Date.now() + 1,
          type: 'bot',
          content: 'Sorry, I encountered an error. Please try again.',
          timestamp: new Date(),
          sender: 'AI Agent'
        };
        setMessages(prev => [...prev, errorMessage]);
      }
    } else {
      // Fallback: Simulate bot response if AG-UI is not enabled
      setTimeout(() => {
        setIsTyping(false);
        const botMessage = {
          id: Date.now() + 1,
          type: 'bot',
          content: 'Thank you for your message! This is a preview response. Enable AG-UI in settings to get dynamic responses.',
          timestamp: new Date(),
          sender: 'AI Agent'
        };
        setMessages(prev => [...prev, botMessage]);
      }, 1500);
    }
  };

  const handleQuickQuestion = (question) => {
    const sendMode = config.behavior?.quickQuestionsSendMode || 'direct';
    
    if (sendMode === 'preview') {
      // Preview mode: fill input box for user to review/edit
      setInputValue(question.question || question.title);
    } else {
      // Direct mode: send immediately
      handleSend(question.question || question.title);
    }
  };

  const handleEscalate = (wantsHuman) => {
    setShowEscalation(false);
    if (wantsHuman) {
      setShowContactForm(true);
    } else {
      const botMessage = {
        id: Date.now(),
        type: 'bot',
        content: 'No problem! Feel free to ask me anything else.',
        timestamp: new Date(),
        sender: 'AI Agent'
      };
      setMessages(prev => [...prev, botMessage]);
    }
  };

  const simulateEscalation = () => {
    const escalationMessage = {
      id: Date.now(),
      type: 'bot',
      content: "It seems I'm not able to effectively help out on your request. Would you like to talk to human agent instead?",
      timestamp: new Date(),
      sender: 'AI Agent',
      hasActions: true
    };
    setMessages(prev => [...prev, escalationMessage]);
    setShowEscalation(true);
  };

  const theme = config.theme || {};
  const branding = config.branding || {};
  const features = config.features || {};
  const quickQuestionsEnabled = config.behavior?.quickQuestionsEnabled !== false;
  const quickQuestions = config.behavior?.quickQuestions || [];
  const quickQuestionsPosition = config.behavior?.quickQuestionsPosition || 'below-messages';
  
  const shouldShowQuickQuestions = quickQuestionsEnabled && 
    quickQuestions.length > 0 && 
    quickQuestions.some(q => q.title && q.title.trim());

  const QuickQuestionsComponent = () => (
    shouldShowQuickQuestions && (
      <div className="quick-questions">
        {quickQuestions
          .filter(q => q.title && q.title.trim())
          .map((question, idx) => (
            <button
              key={idx}
              className="quick-question-btn"
              onClick={() => handleQuickQuestion(question)}
              style={{
                borderColor: theme.primaryColor,
                color: theme.primaryColor
              }}
              title={question.question || question.title}
            >
              {question.title}
            </button>
          ))}
      </div>
    )
  );

  const dimensions = theme.dimensions || {};

  return (
    <div
      className="chat-widget"
      style={{
        '--primary-color': theme.primaryColor,
        '--bg-color': theme.backgroundColor,
        '--text-color': theme.textColor,
        '--accent-color': theme.accentColor,
        '--border-radius': theme.borderRadius,
        '--widget-width': dimensions.width || '400px',
        '--widget-height': dimensions.height || '600px'
      }}
    >
      {/* Header */}
      <div className="chat-header">
        <button className="chat-back-btn" onClick={onClose} title="Back">
          <ChevronLeft size={20} />
        </button>
        <div className="chat-header-info">
          {branding.logo ? (
            <img src={branding.logo} alt="Logo" className="chat-avatar" />
          ) : (
            <div className="chat-avatar" style={{ background: theme.primaryColor }}>
              {(branding.title || 'A').charAt(0)}
            </div>
          )}
          <div className="chat-header-text">
            <div className="chat-title">{branding.title || 'AI Agent'}</div>
          </div>
        </div>
        {config.displayMode === 'bubble' && onClose && (
          <button className="chat-close-btn" onClick={onClose} title="Close">
            <X size={20} />
          </button>
        )}
      </div>

      {/* Messages */}
      <div className="chat-messages">
        {messages.map((message) => (
          <div key={message.id} className="message-wrapper">
            <div className={`message message-${message.type}`}>
              <div className="message-content">{message.content}</div>
            </div>
            {message.type === 'bot' && (
              <div className="message-meta">
                {message.sender} • {formatTime(message.timestamp)}
              </div>
            )}
            {message.hasActions && showEscalation && (
              <div className="message-actions">
                <button className="action-btn" onClick={() => handleEscalate(true)}>
                  Yes
                </button>
                <button className="action-btn action-btn-secondary" onClick={() => handleEscalate(false)}>
                  No
                </button>
              </div>
            )}
            {/* AG-UI Dynamic Components */}
            {message.component && (
              <div className="message-component">
                <DynamicComponent
                  type={message.component.type}
                  data={message.component.data}
                  onAction={async (action, value) => {
                    console.log('Component action:', action, value);
                    // Send action to AG-UI backend
                    if (config.features?.agUiEnabled && config.features?.agUiEndpoint) {
                      try {
                        const response = await fetch(`${config.features.agUiEndpoint}/action`, {
                          method: 'POST',
                          headers: { 'Content-Type': 'application/json' },
                          body: JSON.stringify({
                            action,
                            value,
                            widgetId: config.id || 'preview'
                          })
                        });
                        const data = await response.json();
                        const botMessage = {
                          id: data.id || Date.now(),
                          type: 'bot',
                          content: data.content,
                          timestamp: new Date(data.timestamp || Date.now()),
                          sender: data.sender || 'AI Agent',
                          component: data.component
                        };
                        setMessages(prev => [...prev, botMessage]);
                      } catch (error) {
                        console.error('Action error:', error);
                      }
                    }
                  }}
                  onSubmit={async (formData) => {
                    console.log('Form submitted:', formData);
                    // Send form data to AG-UI backend
                    if (config.features?.agUiEnabled && config.features?.agUiEndpoint) {
                      try {
                        const response = await fetch(`${config.features.agUiEndpoint}/submit`, {
                          method: 'POST',
                          headers: { 'Content-Type': 'application/json' },
                          body: JSON.stringify({
                            componentType: message.component.type,
                            formData,
                            widgetId: config.id || 'preview'
                          })
                        });
                        const data = await response.json();
                        const botMessage = {
                          id: data.id || Date.now(),
                          type: 'bot',
                          content: data.content,
                          timestamp: new Date(data.timestamp || Date.now()),
                          sender: data.sender || 'AI Agent',
                          component: data.component
                        };
                        setMessages(prev => [...prev, botMessage]);
                      } catch (error) {
                        console.error('Submit error:', error);
                      }
                    }
                  }}
                />
              </div>
            )}
          </div>
        ))}

        {isTyping && (
          <div className="message-wrapper">
            <div className="message message-bot">
              <div className="message-content typing-indicator">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
          </div>
        )}

        {/* Quick Questions below messages */}
        {quickQuestionsPosition === 'below-messages' && <QuickQuestionsComponent />}

        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="chat-input-container">
        {/* Quick Questions above input */}
        {quickQuestionsPosition === 'above-input' && <QuickQuestionsComponent />}
        {branding.showPoweredBy !== false && (
          <div className="powered-by">
            <span className="powered-icon">🤖</span>
            Powered by {branding.poweredByText || 'AI Assistant'}
          </div>
        )}
        <div className="chat-input-wrapper">
          <input
            type="text"
            className="chat-input"
            placeholder={config.behavior?.placeholderText || 'Type a message...'}
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
          />
          <div className="chat-input-actions">
            <button className="chat-icon-btn" title="Emoji">
              <Smile size={20} />
            </button>
            {features.fileUpload && (
              <button className="chat-icon-btn" title="Attach file">
                <Paperclip size={20} />
              </button>
            )}
            <button
              className="chat-send-btn"
              onClick={handleSend}
              disabled={!inputValue.trim()}
              title="Send"
            >
              <Send size={18} />
            </button>
          </div>
        </div>
        <button className="chat-menu-btn" onClick={() => setShowMenu(!showMenu)}>
          <ChevronDown size={20} />
        </button>
      </div>

      {/* Contact Form Modal */}
      {showContactForm && (
        <div className="chat-modal-overlay" onClick={() => setShowContactForm(false)}>
          <div className="chat-modal" onClick={(e) => e.stopPropagation()}>
            <div className="chat-modal-header">
              <h3>Request Assistant</h3>
              <button className="chat-modal-close" onClick={() => setShowContactForm(false)}>
                <X size={20} />
              </button>
            </div>
            <div className="chat-modal-body">
              <input type="text" placeholder="Name" className="form-input" />
              <input type="text" placeholder="Company" className="form-input" />
              <input type="email" placeholder="Email" className="form-input" />
              <div className="phone-input">
                <select className="country-code">
                  <option value="+62">🇮🇩 +62</option>
                  <option value="+1">🇺🇸 +1</option>
                  <option value="+44">🇬🇧 +44</option>
                </select>
                <input type="tel" placeholder="Phone number" className="form-input" />
              </div>
              <button className="submit-btn" style={{ background: theme.primaryColor }}>
                Request assistant
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Debug: Test escalation */}
      {messages.length === 1 && (
        <button
          onClick={simulateEscalation}
          style={{
            position: 'absolute',
            bottom: '10px',
            right: '10px',
            fontSize: '10px',
            padding: '4px 8px',
            opacity: 0.5
          }}
        >
          Test Escalation
        </button>
      )}
    </div>
  );
}

function formatTime(date) {
  const now = new Date();
  const diff = Math.floor((now - date) / 1000);
  
  if (diff < 60) return 'Just now';
  if (diff < 3600) return `${Math.floor(diff / 60)} min ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)} hr ago`;
  return date.toLocaleDateString();
}

export default ChatWidget;

