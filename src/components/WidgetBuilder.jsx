import React, { useState } from 'react';
import { ArrowLeft, Save, Eye } from 'lucide-react';
import ChatWidgetContainer from './ChatWidgetContainer';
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
                  <label>Display Mode</label>
                  <select
                    value={widget.displayMode || 'bubble'}
                    onChange={(e) => updateWidget('displayMode', e.target.value)}
                  >
                    <option value="bubble">💬 Bubble (Collapsible)</option>
                    <option value="panel">📌 Side Panel (Always Visible)</option>
                  </select>
                  <p className="field-description">
                    {widget.displayMode === 'panel' 
                      ? 'Widget will be fixed on the right side of the page'
                      : 'Widget will appear as a floating bubble that users can click to expand'}
                  </p>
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
                  <label>Logo</label>
                  <p className="field-description" style={{ marginBottom: '12px' }}>
                    Upload an image or provide a URL
                  </p>
                  
                  {/* Logo Preview */}
                  {widget.branding.logo && (
                    <div className="logo-preview">
                      <img src={widget.branding.logo} alt="Logo preview" />
                      <button
                        className="logo-remove"
                        onClick={() => updateWidget('branding.logo', '')}
                        type="button"
                      >
                        ×
                      </button>
                    </div>
                  )}

                  {/* Upload Button */}
                  <div className="logo-upload-options">
                    <label className="upload-btn">
                      📁 Upload Image
                      <input
                        type="file"
                        accept="image/*"
                        style={{ display: 'none' }}
                        onChange={(e) => {
                          const file = e.target.files[0];
                          if (file) {
                            const reader = new FileReader();
                            reader.onloadend = () => {
                              updateWidget('branding.logo', reader.result);
                            };
                            reader.readAsDataURL(file);
                          }
                        }}
                      />
                    </label>
                    <span className="upload-divider">or</span>
                  </div>

                  {/* URL Input */}
                  <input
                    type="text"
                    value={widget.branding.logo?.startsWith('data:') ? '' : (widget.branding.logo || '')}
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

                {widget.displayMode !== 'panel' && (
                  <div className="form-group">
                    <label>Bubble Position</label>
                    <select
                      value={widget.behavior.position}
                      onChange={(e) => updateWidget('behavior.position', e.target.value)}
                    >
                      <option value="bottom-right">Bottom Right</option>
                      <option value="bottom-left">Bottom Left</option>
                      <option value="side-right">Side Right</option>
                    </select>
                    <p className="field-description">
                      Where the chat bubble should appear on the page
                    </p>
                  </div>
                )}

                <div className="form-group">
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={widget.behavior.autoOpen}
                      onChange={(e) => updateWidget('behavior.autoOpen', e.target.checked)}
                    />
                    {widget.displayMode === 'panel' 
                      ? 'Show panel on page load' 
                      : 'Auto-open chat on page load'}
                  </label>
                </div>

                {widget.displayMode === 'panel' && (
                  <div className="form-group">
                    <label className="checkbox-label">
                      <input
                        type="checkbox"
                        checked={widget.behavior?.showFloatingToggle}
                        onChange={(e) => updateWidget('behavior.showFloatingToggle', e.target.checked)}
                      />
                      Show floating toggle button when collapsed
                    </label>
                    <p className="field-description">
                      Displays a floating button (like bubble mode) when the panel is collapsed
                    </p>
                  </div>
                )}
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

                {widget.displayMode === 'panel' && (
                  <>
                    <h4 style={{ marginTop: '32px', marginBottom: '12px', fontSize: '16px', fontWeight: 600 }}>
                      Control the Panel from Your Page
                    </h4>
                    <p className="section-description">
                      Use these JavaScript commands to control the chat panel from your own buttons or links.
                    </p>
                    
                    <div className="code-block">
                      <pre>
{`// Open the chat panel
ChatWidgetAPI.open();

// Close the chat panel
ChatWidgetAPI.close();

// Toggle the chat panel
ChatWidgetAPI.toggle();

// Check if panel is open
if (ChatWidgetAPI.isOpen()) {
  console.log('Panel is open');
}`}
                      </pre>
                    </div>

                    <h4 style={{ marginTop: '24px', marginBottom: '12px', fontSize: '14px', fontWeight: 600 }}>
                      Example: Add a button to your page
                    </h4>
                    <div className="code-block">
                      <pre>
{`<button onclick="ChatWidgetAPI.toggle()">
  Toggle Chat
</button>

<a href="#" onclick="ChatWidgetAPI.open(); return false;">
  Contact Support
</a>`}
                      </pre>
                    </div>
                  </>
                )}
              </div>
            )}
          </div>
        </div>

        {showPreview && (
          <div className="builder-preview">
            <div className="preview-header">
              <h3>Live Preview</h3>
              <span className="preview-mode">
                {widget.displayMode === 'panel' ? '📌 Panel Mode' : '💬 Bubble Mode'}
              </span>
            </div>
            <div className="preview-content" style={{
              background: widget.displayMode === 'panel' ? '#f0f0f0' : '#e5e5e5',
              position: 'relative'
            }}>
              {widget.displayMode === 'panel' ? (
                <div style={{ position: 'absolute', right: 0, top: 0, height: '100%' }}>
                  <ChatWidgetContainer config={widget} />
                </div>
              ) : (
                <div style={{ 
                  position: 'relative', 
                  width: '100%', 
                  height: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <div style={{ color: '#666', marginBottom: '300px', fontSize: '14px' }}>
                    Click the bubble to test →
                  </div>
                  <ChatWidgetContainer config={widget} />
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default WidgetBuilder;


