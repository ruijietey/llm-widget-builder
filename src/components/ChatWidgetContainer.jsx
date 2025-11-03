import React, { useState, useEffect } from 'react';
import { MessageCircle, X, Minimize2, ChevronRight, ChevronLeft } from 'lucide-react';
import ChatWidget from './ChatWidget';
import './ChatWidgetContainer.css';

function ChatWidgetContainer({ config }) {
  const [isOpen, setIsOpen] = useState(config.behavior?.autoOpen || false);
  const displayMode = config.displayMode || 'bubble'; // 'bubble' or 'panel'

  // Expose global API for users to control the widget from their page
  useEffect(() => {
    window.ChatWidgetAPI = {
      open: () => setIsOpen(true),
      close: () => setIsOpen(false),
      toggle: () => setIsOpen(prev => !prev),
      isOpen: () => isOpen
    };

    return () => {
      delete window.ChatWidgetAPI;
    };
  }, [isOpen]);

  // Panel mode: collapsible side panel
  if (displayMode === 'panel') {
    return (
      <>
        <div className={`chat-widget-panel-container ${isOpen ? 'open' : 'closed'}`}>
          <ChatWidget config={config} onClose={() => setIsOpen(false)} />
          
          {/* Collapse button on panel edge */}
          <button
            className="panel-toggle-btn"
            onClick={() => setIsOpen(!isOpen)}
            style={{ background: config.theme?.primaryColor || '#6366f1' }}
            title={isOpen ? 'Collapse panel' : 'Expand panel'}
          >
            {isOpen ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
          </button>
        </div>

        {/* Optional floating toggle button (when panel is collapsed) */}
        {!isOpen && config.behavior?.showFloatingToggle && (
          <button
            className={`panel-floating-toggle ${config.behavior?.position || 'bottom-right'}`}
            onClick={() => setIsOpen(true)}
            style={{ background: config.theme?.primaryColor || '#6366f1' }}
            title="Open chat"
          >
            <MessageCircle size={24} />
            {config.branding?.showBadge && (
              <span className="chat-badge">1</span>
            )}
          </button>
        )}
      </>
    );
  }

  // Bubble mode: collapsible with floating button
  return (
    <div className={`chat-widget-bubble-container ${config.behavior?.position || 'bottom-right'}`}>
      {isOpen ? (
        <div className="chat-widget-expanded">
          <ChatWidget config={config} onClose={() => setIsOpen(false)} />
        </div>
      ) : (
        <button
          className="chat-bubble-btn"
          onClick={() => setIsOpen(true)}
          style={{
            background: config.theme?.primaryColor || '#6366f1'
          }}
          title={`Chat with ${config.branding?.title || 'us'}`}
        >
          <MessageCircle size={24} />
          {config.branding?.showBadge && (
            <span className="chat-badge">1</span>
          )}
        </button>
      )}
    </div>
  );
}

export default ChatWidgetContainer;

