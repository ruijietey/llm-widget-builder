import React from 'react';
import { Plus, Edit, Trash2, Code } from 'lucide-react';
import './WidgetList.css';

function WidgetList({ widgets, onCreateWidget, onEditWidget, onDeleteWidget }) {
  return (
    <div className="widget-list-container">
      <div className="widget-list-header">
        <div>
          <h1>Chat Widget Builder</h1>
          <p>Create and manage your AI assistant widgets</p>
        </div>
        <button className="btn-primary" onClick={onCreateWidget}>
          <Plus size={20} />
          Create Widget
        </button>
      </div>

      <div className="widgets-grid">
        {widgets.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">💬</div>
            <h2>No widgets yet</h2>
            <p>Create your first chat widget to get started</p>
            <button className="btn-primary" onClick={onCreateWidget}>
              <Plus size={20} />
              Create Widget
            </button>
          </div>
        ) : (
          widgets.map(widget => (
            <div key={widget.id} className="widget-card">
              <div className="widget-card-header">
                <div className="widget-preview-mini" style={{
                  background: widget.theme?.primaryColor || '#6366f1'
                }}>
                  {widget.branding?.logo ? (
                    <img src={widget.branding.logo} alt={widget.name} />
                  ) : (
                    <span className="widget-icon">💬</span>
                  )}
                </div>
                <div className="widget-info">
                  <h3>{widget.name}</h3>
                  <span className="widget-type">{widget.type}</span>
                </div>
              </div>

              <div className="widget-card-body">
                <div className="widget-detail">
                  <strong>Title:</strong> {widget.branding?.title}
                </div>
                <div className="widget-detail">
                  <strong>Position:</strong> {widget.behavior?.position}
                </div>
                <div className="widget-detail">
                  <strong>Updated:</strong>{' '}
                  {new Date(widget.updatedAt).toLocaleDateString()}
                </div>
              </div>

              <div className="widget-card-actions">
                <button
                  className="btn-icon"
                  onClick={() => onEditWidget(widget)}
                  title="Edit"
                >
                  <Edit size={18} />
                </button>
                <button
                  className="btn-icon btn-icon-danger"
                  onClick={() => onDeleteWidget(widget.id)}
                  title="Delete"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default WidgetList;

