import React, { useState } from 'react';
import { ArrowLeft, Save, Eye } from 'lucide-react';
import ChatWidget from './ChatWidget';
import './WidgetBuilder.css';

function WidgetBuilder({ widget: initialWidget, onSave, onCancel }) {
  const [widget, setWidget] = useState(initialWidget);
  const [activeTab, setActiveTab] = useState('general');
  const [showPreview, setShowPreview] = useState(true);

  const updateWidget = (path, value) => {
    setWidget(prev => {
      const keys = path.split('.');
      const newWidget = JSON.parse(JSON.stringify(prev));
      let current = newWidget;
      
      for (let i = 0; i < keys.length - 1; i++) {
        current = current[keys[i]];
      }
      current[keys[keys.length - 1]] = value;
      
      return newWidget;
    });
  };

  const tabs = [
    { id: 'general', label: 'General' },
    { id: 'theme', label: 'Theme' },
    { id: 'branding', label: 'Branding' },
    { id: 'behavior', label: 'Behavior' },
    { id: 'features', label: 'Features' },
    { id: 'embed', label: 'Embed Code' }
  ];

  return (
    <div className="widget-builder">
      <div className="builder-header">
        <button className="btn-back" onClick={onCancel}>
          <ArrowLeft size={20} />
          Back
        </button>
        <div className="builder-title">
          <h2>{widget.id ? 'Edit Widget' : 'Create Widget'}</h2>
        </div>
        <div className="builder-actions">
          <button
            className="btn-secondary"
            onClick={() => setShowPreview(!showPreview)}
          >
            <Eye size={18} />
            {showPreview ? 'Hide' : 'Show'} Preview
          </button>
          <button className="btn-primary" onClick={() => onSave(widget)}>
            <Save size={18} />
            Save Widget
          </button>
        </div>
      </div>

      <div className="builder-content">
        <div className="builder-editor">
          <div className="builder-tabs">
            {tabs.map(tab => (
              <button
                key={tab.id}
                className={`tab ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="builder-form">
            {activeTab === 'general' && (
              <div className="form-section">
                <h3>General Settings</h3>
                
                <div className="form-group">
                  <label>Widget Name</label>
                  <input
                    type="text"
                    value={widget.name}
                    onChange={(e) => updateWidget('name', e.target.value)}
                    placeholder="My Chat Widget"
                  />
                </div>

                <div className="form-group">
                  <label>Widget Type</label>
                  <select
                    value={widget.type}
                    onChange={(e) => updateWidget('type', e.target.value)}
                  >
                    <option value="chat-panel">Chat Panel</option>
                    <option value="chat-bubble">Chat Bubble</option>
                    <option value="side-panel">Side Panel</option>
                  </select>
                </div>
              </div>
            )}

            {activeTab === 'theme' && (
              <div className="form-section">
                <h3>Theme Customization</h3>
                
                <div className="form-group">
                  <label>Primary Color</label>
                  <div className="color-input">
                    <input
                      type="color"
                      value={widget.theme.primaryColor}
                      onChange={(e) => updateWidget('theme.primaryColor', e.target.value)}
                    />
                    <input
                      type="text"
                      value={widget.theme.primaryColor}
                      onChange={(e) => updateWidget('theme.primaryColor', e.target.value)}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Background Color</label>
                  <div className="color-input">
                    <input
                      type="color"
                      value={widget.theme.backgroundColor}
                      onChange={(e) => updateWidget('theme.backgroundColor', e.target.value)}
                    />
                    <input
                      type="text"
                      value={widget.theme.backgroundColor}
                      onChange={(e) => updateWidget('theme.backgroundColor', e.target.value)}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Text Color</label>
                  <div className="color-input">
                    <input
                      type="color"
                      value={widget.theme.textColor}
                      onChange={(e) => updateWidget('theme.textColor', e.target.value)}
                    />
                    <input
                      type="text"
                      value={widget.theme.textColor}
                      onChange={(e) => updateWidget('theme.textColor', e.target.value)}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Border Radius</label>
                  <input
                    type="text"
                    value={widget.theme.borderRadius}
                    onChange={(e) => updateWidget('theme.borderRadius', e.target.value)}
                    placeholder="12px"
                  />
                </div>
              </div>
            )}

            {activeTab === 'branding' && (
              <div className="form-section">
                <h3>Branding</h3>
                
                <div className="form-group">
                  <label>Title</label>
                  <input
                    type="text"
                    value={widget.branding.title}
                    onChange={(e) => updateWidget('branding.title', e.target.value)}
                    placeholder="Assistant"
                  />
                </div>

                <div className="form-group">
                  <label>Subtitle</label>
                  <input
                    type="text"
                    value={widget.branding.subtitle}
                    onChange={(e) => updateWidget('branding.subtitle', e.target.value)}
                    placeholder="We're here to help 24/7"
                  />
                </div>

                <div className="form-group">
                  <label>Logo URL</label>
                  <input
                    type="text"
                    value={widget.branding.logo}
                    onChange={(e) => updateWidget('branding.logo', e.target.value)}
                    placeholder="https://example.com/logo.png"
                  />
                </div>
              </div>
            )}

            {activeTab === 'behavior' && (
              <div className="form-section">
                <h3>Behavior Settings</h3>
                
                <div className="form-group">
                  <label>Welcome Message</label>
                  <textarea
                    value={widget.behavior.welcomeMessage}
                    onChange={(e) => updateWidget('behavior.welcomeMessage', e.target.value)}
                    placeholder="Hello! How can I help you today?"
                    rows="3"
                  />
                </div>

                <div className="form-group">
                  <label>Placeholder Text</label>
                  <input
                    type="text"
                    value={widget.behavior.placeholderText}
                    onChange={(e) => updateWidget('behavior.placeholderText', e.target.value)}
                    placeholder="Type your message..."
                  />
                </div>

                <div className="form-group">
                  <label>Position</label>
                  <select
                    value={widget.behavior.position}
                    onChange={(e) => updateWidget('behavior.position', e.target.value)}
                  >
                    <option value="bottom-right">Bottom Right</option>
                    <option value="bottom-left">Bottom Left</option>
                    <option value="side-right">Side Right</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={widget.behavior.autoOpen}
                      onChange={(e) => updateWidget('behavior.autoOpen', e.target.checked)}
                    />
                    Auto-open on page load
                  </label>
                </div>
              </div>
            )}

            {activeTab === 'features' && (
              <div className="form-section">
                <h3>Features</h3>
                
                <div className="form-group">
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={widget.features.fileUpload}
                      onChange={(e) => updateWidget('features.fileUpload', e.target.checked)}
                    />
                    File Upload
                  </label>
                </div>

                <div className="form-group">
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={widget.features.voiceInput}
                      onChange={(e) => updateWidget('features.voiceInput', e.target.checked)}
                    />
                    Voice Input
                  </label>
                </div>

                <div className="form-group">
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={widget.features.typingIndicator}
                      onChange={(e) => updateWidget('features.typingIndicator', e.target.checked)}
                    />
                    Typing Indicator
                  </label>
                </div>

                <div className="form-group">
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={widget.features.messageHistory}
                      onChange={(e) => updateWidget('features.messageHistory', e.target.checked)}
                    />
                    Message History
                  </label>
                </div>

                <div className="form-group">
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={widget.features.suggestedQuestions}
                      onChange={(e) => updateWidget('features.suggestedQuestions', e.target.checked)}
                    />
                    Suggested Questions
                  </label>
                </div>
              </div>
            )}

            {activeTab === 'embed' && (
              <div className="form-section">
                <h3>Embed Code</h3>
                <p className="section-description">
                  Copy and paste this code into your website to embed the chat widget.
                </p>
                
                <div className="code-block">
                  <pre>
{`<script src="https://your-domain.com/widget.js"></script>
<script>
  ChatWidget.init({
    widgetId: '${widget.id || 'YOUR_WIDGET_ID'}',
    apiUrl: 'https://your-domain.com/api'
  });
</script>`}
                  </pre>
                  <button
                    className="btn-copy"
                    onClick={() => {
                      navigator.clipboard.writeText(
                        `<script src="https://your-domain.com/widget.js"></script>\n<script>\n  ChatWidget.init({\n    widgetId: '${widget.id || 'YOUR_WIDGET_ID'}',\n    apiUrl: 'https://your-domain.com/api'\n  });\n</script>`
                      );
                      alert('Copied to clipboard!');
                    }}
                  >
                    Copy Code
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {showPreview && (
          <div className="builder-preview">
            <div className="preview-header">
              <h3>Live Preview</h3>
            </div>
            <div className="preview-content">
              <ChatWidget config={widget} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default WidgetBuilder;

