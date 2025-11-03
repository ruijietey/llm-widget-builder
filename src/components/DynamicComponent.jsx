import React, { useState } from 'react';
import './DynamicComponent.css';

/**
 * Dynamic Component Renderer for AG-UI Integration
 * Renders custom UI components sent by AI agents
 */

// Form Component
function FormComponent({ data, onSubmit }) {
  const [formData, setFormData] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit?.(formData);
  };

  return (
    <form className="dynamic-form" onSubmit={handleSubmit}>
      <h4>{data.title}</h4>
      {data.fields?.map((field, idx) => (
        <div key={idx} className="form-field">
          <label>{field.label}</label>
          {field.type === 'textarea' ? (
            <textarea
              placeholder={field.placeholder}
              required={field.required}
              onChange={(e) => setFormData({ ...formData, [field.name]: e.target.value })}
            />
          ) : field.type === 'select' ? (
            <select
              required={field.required}
              onChange={(e) => setFormData({ ...formData, [field.name]: e.target.value })}
            >
              <option value="">Select...</option>
              {field.options?.map((opt, i) => (
                <option key={i} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          ) : (
            <input
              type={field.type || 'text'}
              placeholder={field.placeholder}
              required={field.required}
              onChange={(e) => setFormData({ ...formData, [field.name]: e.target.value })}
            />
          )}
        </div>
      ))}
      <button type="submit" className="form-submit">{data.submitText || 'Submit'}</button>
    </form>
  );
}

// Card Component
function CardComponent({ data }) {
  return (
    <div className="dynamic-card">
      {data.image && <img src={data.image} alt={data.title} className="card-image" />}
      <div className="card-content">
        {data.title && <h4>{data.title}</h4>}
        {data.description && <p>{data.description}</p>}
        {data.actions && (
          <div className="card-actions">
            {data.actions.map((action, idx) => (
              <button
                key={idx}
                className={`card-btn ${action.variant || 'primary'}`}
                onClick={() => action.onClick?.()}
              >
                {action.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// List Component
function ListComponent({ data }) {
  return (
    <div className="dynamic-list">
      {data.title && <h4>{data.title}</h4>}
      <ul>
        {data.items?.map((item, idx) => (
          <li key={idx}>
            {item.icon && <span className="list-icon">{item.icon}</span>}
            <div className="list-content">
              {item.title && <strong>{item.title}</strong>}
              {item.description && <p>{item.description}</p>}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

// Status Component
function StatusComponent({ data }) {
  const statusColors = {
    success: '#10b981',
    warning: '#f59e0b',
    error: '#ef4444',
    info: '#3b82f6'
  };

  return (
    <div
      className="dynamic-status"
      style={{ borderLeftColor: statusColors[data.type] || statusColors.info }}
    >
      <div className="status-icon" style={{ color: statusColors[data.type] }}>
        {data.icon || '●'}
      </div>
      <div className="status-content">
        {data.title && <strong>{data.title}</strong>}
        {data.message && <p>{data.message}</p>}
      </div>
    </div>
  );
}

// Button Group Component
function ButtonGroupComponent({ data, onAction }) {
  return (
    <div className="dynamic-button-group">
      {data.message && <p className="button-group-message">{data.message}</p>}
      <div className="button-group">
        {data.buttons?.map((button, idx) => (
          <button
            key={idx}
            className={`group-btn ${button.variant || 'default'}`}
            onClick={() => onAction?.(button.action, button.value)}
          >
            {button.icon && <span>{button.icon}</span>}
            {button.label}
          </button>
        ))}
      </div>
    </div>
  );
}

// Progress Component
function ProgressComponent({ data }) {
  return (
    <div className="dynamic-progress">
      {data.label && <div className="progress-label">{data.label}</div>}
      <div className="progress-bar">
        <div
          className="progress-fill"
          style={{ width: `${data.value || 0}%` }}
        />
      </div>
      {data.showValue && <div className="progress-value">{data.value}%</div>}
    </div>
  );
}

// Main Dynamic Component Renderer
function DynamicComponent({ type, data, onAction, onSubmit }) {
  switch (type) {
    case 'form':
      return <FormComponent data={data} onSubmit={onSubmit} />;
    case 'card':
      return <CardComponent data={data} />;
    case 'list':
      return <ListComponent data={data} />;
    case 'status':
      return <StatusComponent data={data} />;
    case 'buttons':
      return <ButtonGroupComponent data={data} onAction={onAction} />;
    case 'progress':
      return <ProgressComponent data={data} />;
    default:
      return (
        <div className="dynamic-fallback">
          <p>Unsupported component type: {type}</p>
        </div>
      );
  }
}

export default DynamicComponent;

