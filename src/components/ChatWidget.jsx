import React, { useState, useRef, useEffect } from 'react';
import { Send, Paperclip, Mic, X, Minimize2 } from 'lucide-react';
import './ChatWidget.css';

function ChatWidget({ config }) {
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'bot',
      content: config.behavior?.welcomeMessage || 'Hello! How can I help you today?',
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = () => {
    if (!inputValue.trim()) return;

    const newMessage = {
      id: Date.now(),
      type: 'user',
      content: inputValue,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, newMessage]);
    setInputValue('');

    // Simulate bot response
    if (config.features?.typingIndicator) {
      setIsTyping(true);
    }

    setTimeout(() => {
      setIsTyping(false);
      const botMessage = {
        id: Date.now() + 1,
        type: 'bot',
        content: 'Thank you for your message! This is a preview response.',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botMessage]);
    }, 1500);
  };

  const suggestedQuestions = [
    'Tell me about your services',
    'How can I get started?',
    'Contact support'
  ];

  const theme = config.theme || {};
  const branding = config.branding || {};
  const features = config.features || {};

  return (
    <div
      className="chat-widget"
      style={{
        '--primary-color': theme.primaryColor,
        '--bg-color': theme.backgroundColor,
        '--text-color': theme.textColor,
        '--accent-color': theme.accentColor,
        '--border-radius': theme.borderRadius
      }}
    >
      {/* Header */}
      <div className="chat-header">
        <div className="chat-header-info">
          {branding.logo && (
            <img src={branding.logo} alt="Logo" className="chat-logo" />
          )}
          <div>
            <div className="chat-title">{branding.title || 'Assistant'}</div>
            <div className="chat-subtitle">{branding.subtitle || 'Online'}</div>
          </div>
        </div>
        <div className="chat-header-actions">
          <button className="chat-icon-btn">
            <Minimize2 size={18} />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="chat-messages">
        {messages.map((message) => (
          <div key={message.id} className={`message message-${message.type}`}>
            <div className="message-content">{message.content}</div>
          </div>
        ))}

        {isTyping && (
          <div className="message message-bot">
            <div className="message-content typing-indicator">
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>
        )}

        {features.suggestedQuestions && messages.length === 1 && (
          <div className="suggested-questions">
            {suggestedQuestions.map((question, idx) => (
              <button
                key={idx}
                className="suggested-question"
                onClick={() => setInputValue(question)}
              >
                {question}
              </button>
            ))}
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="chat-input-container">
        <div className="chat-input-wrapper">
          {features.fileUpload && (
            <button className="chat-icon-btn">
              <Paperclip size={20} />
            </button>
          )}
          <input
            type="text"
            className="chat-input"
            placeholder={config.behavior?.placeholderText || 'Type your message...'}
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
          />
          {features.voiceInput && (
            <button className="chat-icon-btn">
              <Mic size={20} />
            </button>
          )}
          <button
            className="chat-send-btn"
            onClick={handleSend}
            disabled={!inputValue.trim()}
          >
            <Send size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default ChatWidget;

