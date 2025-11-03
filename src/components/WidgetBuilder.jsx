import React, { useState } from 'react';
import { ArrowLeft, Save, Eye, ChevronDown, ChevronUp, Trash2 } from 'lucide-react';
import ChatWidgetContainer from './ChatWidgetContainer';
import './WidgetBuilder.css';

// Question List Item Component
function QuestionListItem({ question, index, onDelete }) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="question-list-item">
      <div className="question-list-header">
        <div className="question-title-wrapper">
          <span className="question-number">{index + 1}</span>
          <span className="question-title">{question.title || 'Untitled'}</span>
        </div>
        <div className="question-actions">
          <button
            type="button"
            className="btn-expand"
            onClick={() => setIsExpanded(!isExpanded)}
            title={isExpanded ? 'Collapse' : 'Expand'}
          >
            {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>
          <button
            type="button"
            className="btn-delete-question"
            onClick={onDelete}
            title="Delete"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>
      {isExpanded && (
        <div className="question-expanded-content">
          <div className="question-detail">
            <span className="detail-label">Full Question:</span>
            <span className="detail-value">{question.question || 'Not set'}</span>
          </div>
        </div>
      )}
    </div>
  );
}

// Question Creator Component
function QuestionCreator({ onAdd }) {
  const [title, setTitle] = useState('');
  const [question, setQuestion] = useState('');

  const handleAdd = () => {
    if (!title.trim()) {
      alert('Please enter a title');
      return;
    }
    if (!question.trim()) {
      alert('Please enter a question');
      return;
    }

    onAdd({ title, question });
    setTitle('');
    setQuestion('');
  };

  return (
    <div className="question-creator">
      <div className="creator-field">
        <label className="creator-label">Title (shown on button)</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g., Get Started"
          className="creator-input"
        />
      </div>
      <div className="creator-field">
        <label className="creator-label">Question (sent to AI)</label>
        <input
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="e.g., How do I get started with your service?"
          className="creator-input"
        />
      </div>
      <button
        type="button"
        className="btn-create-question"
        onClick={handleAdd}
      >
        + Add Question
      </button>
    </div>
  );
}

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

  // Helper function to auto-append "px" to numerical values
  const formatPixelValue = (value) => {
    if (!value || value.trim() === '') return value;
    
    const trimmed = value.trim();
    
    // Check if it's a pure number (with optional decimal)
    if (/^\d+\.?\d*$/.test(trimmed)) {
      return trimmed + 'px';
    }
    
    // Return as-is if it already has a unit or is not a number
    return value;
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
                    onBlur={(e) => updateWidget('theme.borderRadius', formatPixelValue(e.target.value))}
                    placeholder="12px"
                  />
                </div>

                <div className="form-section" style={{ marginTop: '32px', paddingTop: '32px', borderTop: '1px solid #e5e7eb' }}>
                  <h4 style={{ fontSize: '16px', marginBottom: '16px' }}>Widget Dimensions</h4>
                  <p className="field-description" style={{ marginBottom: '16px' }}>
                    Set the size of your chat widget. Constrained between 280px-800px width and 300px-900px height.
                  </p>

                  <div className="dimension-grid">
                    <div className="form-group">
                      <label>Width</label>
                      <input
                        type="text"
                        value={widget.theme?.dimensions?.width || '400px'}
                        onChange={(e) => updateWidget('theme.dimensions.width', e.target.value)}
                        onBlur={(e) => updateWidget('theme.dimensions.width', formatPixelValue(e.target.value))}
                        placeholder="400px"
                      />
                      <p className="field-hint">Min: 280px, Max: 800px</p>
                    </div>

                    <div className="form-group">
                      <label>Height</label>
                      <input
                        type="text"
                        value={widget.theme?.dimensions?.height || '600px'}
                        onChange={(e) => updateWidget('theme.dimensions.height', e.target.value)}
                        onBlur={(e) => updateWidget('theme.dimensions.height', formatPixelValue(e.target.value))}
                        placeholder="600px"
                      />
                      <p className="field-hint">Min: 300px, Max: 900px</p>
                    </div>
                  </div>

                  <div className="dimension-presets">
                    <label style={{ fontSize: '13px', fontWeight: 500, color: '#6b7280', marginBottom: '8px', display: 'block' }}>Quick Presets:</label>
                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                      <button
                        type="button"
                        className="preset-btn"
                        onClick={() => {
                          updateWidget('theme.dimensions.width', '400px');
                          updateWidget('theme.dimensions.height', '600px');
                        }}
                      >
                        Default (400×600)
                      </button>
                      <button
                        type="button"
                        className="preset-btn"
                        onClick={() => {
                          updateWidget('theme.dimensions.width', '360px');
                          updateWidget('theme.dimensions.height', '500px');
                        }}
                      >
                        Compact (360×500)
                      </button>
                      <button
                        type="button"
                        className="preset-btn"
                        onClick={() => {
                          updateWidget('theme.dimensions.width', '480px');
                          updateWidget('theme.dimensions.height', '700px');
                        }}
                      >
                        Large (480×700)
                      </button>
                      <button
                        type="button"
                        className="preset-btn"
                        onClick={() => {
                          updateWidget('theme.dimensions.width', '320px');
                          updateWidget('theme.dimensions.height', '450px');
                        }}
                      >
                        Mobile (320×450)
                      </button>
                    </div>
                  </div>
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

                <div className="form-section" style={{ marginTop: '32px', paddingTop: '32px', borderTop: '1px solid #e5e7eb' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
                    <h4 style={{ fontSize: '16px', margin: 0 }}>Quick Questions</h4>
                    <label className="toggle-switch">
                      <input
                        type="checkbox"
                        checked={widget.behavior?.quickQuestionsEnabled !== false}
                        onChange={(e) => updateWidget('behavior.quickQuestionsEnabled', e.target.checked)}
                      />
                      <span className="toggle-slider"></span>
                    </label>
                  </div>
                  <p className="field-description" style={{ marginBottom: '16px' }}>
                    Add suggested questions that users can click to quickly start a conversation
                  </p>

                  {widget.behavior?.quickQuestionsEnabled !== false && (
                    <>
                      <div className="form-group">
                        <label>Display Position</label>
                        <div className="position-selector">
                          <button
                            type="button"
                            className={`position-option ${widget.behavior?.quickQuestionsPosition === 'below-messages' ? 'active' : ''}`}
                            onClick={() => updateWidget('behavior.quickQuestionsPosition', 'below-messages')}
                          >
                            <div className="position-icon">💬</div>
                            <div className="position-label">Below Messages</div>
                            <div className="position-description">In message area</div>
                          </button>
                          <button
                            type="button"
                            className={`position-option ${widget.behavior?.quickQuestionsPosition === 'above-input' ? 'active' : ''}`}
                            onClick={() => updateWidget('behavior.quickQuestionsPosition', 'above-input')}
                          >
                            <div className="position-icon">⬆️</div>
                            <div className="position-label">Above Input</div>
                            <div className="position-description">Always visible</div>
                          </button>
                        </div>
                      </div>

                      <div className="form-group">
                        <label>Send Mode</label>
                        <div className="position-selector">
                          <button
                            type="button"
                            className={`position-option ${widget.behavior?.quickQuestionsSendMode === 'direct' || !widget.behavior?.quickQuestionsSendMode ? 'active' : ''}`}
                            onClick={() => updateWidget('behavior.quickQuestionsSendMode', 'direct')}
                          >
                            <div className="position-icon">⚡</div>
                            <div className="position-label">Direct Send</div>
                            <div className="position-description">Send immediately</div>
                          </button>
                          <button
                            type="button"
                            className={`position-option ${widget.behavior?.quickQuestionsSendMode === 'preview' ? 'active' : ''}`}
                            onClick={() => updateWidget('behavior.quickQuestionsSendMode', 'preview')}
                          >
                            <div className="position-icon">👁️</div>
                            <div className="position-label">Preview Mode</div>
                            <div className="position-description">Fill input box</div>
                          </button>
                        </div>
                      </div>

                      <div className="form-group">
                        <label>Questions List</label>
                        {(widget.behavior?.quickQuestions || []).length === 0 ? (
                          <div className="empty-questions">
                            <p>No questions added yet. Create your first quick question below.</p>
                          </div>
                        ) : (
                          <div className="questions-list">
                            {(widget.behavior?.quickQuestions || []).map((question, index) => (
                              <QuestionListItem
                                key={index}
                                question={question}
                                index={index}
                                onDelete={() => {
                                  const newQuestions = (widget.behavior?.quickQuestions || []).filter((_, i) => i !== index);
                                  updateWidget('behavior.quickQuestions', newQuestions);
                                }}
                              />
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="form-group">
                        <label>Add New Question</label>
                        <QuestionCreator
                          onAdd={(newQuestion) => {
                            const newQuestions = [...(widget.behavior?.quickQuestions || []), newQuestion];
                            updateWidget('behavior.quickQuestions', newQuestions);
                          }}
                        />
                      </div>
                    </>
                  )}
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

                <div className="form-section" style={{ marginTop: '32px', paddingTop: '32px', borderTop: '1px solid #e5e7eb' }}>
                  <h4 style={{ fontSize: '16px', marginBottom: '8px' }}>AG-UI Integration</h4>
                  <p className="field-description" style={{ marginBottom: '16px' }}>
                    Enable dynamic UI components powered by AI agents. Allows agents to generate forms, cards, lists, and interactive elements within the chat.
                  </p>

                  <div className="form-group">
                    <label className="checkbox-label">
                      <input
                        type="checkbox"
                        checked={widget.features?.agUiEnabled}
                        onChange={(e) => updateWidget('features.agUiEnabled', e.target.checked)}
                      />
                      Enable AG-UI Protocol
                    </label>
                    <p className="field-description">
                      Allows AI agents to render custom UI components like forms, cards, status updates, and interactive buttons
                    </p>
                  </div>

                  {widget.features?.agUiEnabled && (
                    <>
                      <div className="form-group">
                        <label>AG-UI Endpoint</label>
                        <input
                          type="text"
                          value={widget.features?.agUiEndpoint || ''}
                          onChange={(e) => updateWidget('features.agUiEndpoint', e.target.value)}
                          placeholder="https://your-agent-api.com/ag-ui"
                        />
                        <p className="field-description">
                          Your AG-UI compatible agent endpoint
                        </p>
                      </div>

                      <div className="form-group">
                        <label>Supported Component Types</label>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '8px' }}>
                          {['form', 'card', 'list', 'status', 'buttons', 'progress'].map(type => (
                            <label key={type} className="checkbox-label">
                              <input
                                type="checkbox"
                                checked={widget.features?.agUiComponents?.[type] !== false}
                                onChange={(e) => updateWidget(`features.agUiComponents.${type}`, e.target.checked)}
                              />
                              {type.charAt(0).toUpperCase() + type.slice(1)} Components
                            </label>
                          ))}
                        </div>
                      </div>
                    </>
                  )}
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


