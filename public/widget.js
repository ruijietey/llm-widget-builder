(function() {
  'use strict';

  const ChatWidget = {
    config: null,
    container: null,
    isOpen: false,

    init: function(options) {
      this.config = options;
      this.loadWidget();
    },

    loadWidget: async function() {
      try {
        // Fetch widget configuration from API
        const response = await fetch(
          `${this.config.apiUrl}/widgets/${this.config.widgetId}`
        );
        const widgetConfig = await response.json();

        // Inject styles
        this.injectStyles(widgetConfig);

        // Create widget container
        this.createContainer(widgetConfig);

        // Auto-open if configured
        if (widgetConfig.behavior?.autoOpen) {
          this.open();
        }
      } catch (error) {
        console.error('Failed to load chat widget:', error);
      }
    },

    injectStyles: function(config) {
      const style = document.createElement('style');
      style.textContent = `
        .chat-widget-container {
          position: fixed;
          ${this.getPositionStyles(config.behavior?.position)}
          z-index: 9999;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
        }

        .chat-widget-bubble {
          width: 60px;
          height: 60px;
          background: ${config.theme?.primaryColor || '#6366f1'};
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);
          transition: all 0.3s ease;
        }

        .chat-widget-bubble:hover {
          transform: scale(1.1);
          box-shadow: 0 6px 20px rgba(0, 0, 0, 0.3);
        }

        .chat-widget-bubble svg {
          width: 28px;
          height: 28px;
          color: white;
        }

        .chat-widget-panel {
          width: 400px;
          height: 600px;
          background: white;
          border-radius: ${config.theme?.borderRadius || '12px'};
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
          display: none;
          flex-direction: column;
          overflow: hidden;
          margin-bottom: 20px;
        }

        .chat-widget-panel.open {
          display: flex;
        }

        @media (max-width: 768px) {
          .chat-widget-panel {
            width: 100vw;
            height: 100vh;
            border-radius: 0;
            margin: 0;
          }
        }
      `;
      document.head.appendChild(style);
    },

    getPositionStyles: function(position) {
      switch (position) {
        case 'bottom-left':
          return 'bottom: 20px; left: 20px;';
        case 'side-right':
          return 'right: 20px; top: 50%; transform: translateY(-50%);';
        default: // bottom-right
          return 'bottom: 20px; right: 20px;';
      }
    },

    createContainer: function(config) {
      this.container = document.createElement('div');
      this.container.className = 'chat-widget-container';
      
      // Create bubble button
      const bubble = document.createElement('div');
      bubble.className = 'chat-widget-bubble';
      bubble.innerHTML = `
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
        </svg>
      `;
      bubble.onclick = () => this.toggle();

      // Create panel (will be populated with React component in production)
      const panel = document.createElement('div');
      panel.className = 'chat-widget-panel';
      panel.innerHTML = `
        <iframe
          src="${this.config.apiUrl}/widget/${this.config.widgetId}/embed"
          style="width: 100%; height: 100%; border: none;"
        ></iframe>
      `;

      this.container.appendChild(panel);
      this.container.appendChild(bubble);
      document.body.appendChild(this.container);
    },

    toggle: function() {
      this.isOpen ? this.close() : this.open();
    },

    open: function() {
      const panel = this.container.querySelector('.chat-widget-panel');
      panel.classList.add('open');
      this.isOpen = true;
    },

    close: function() {
      const panel = this.container.querySelector('.chat-widget-panel');
      panel.classList.remove('open');
      this.isOpen = false;
    }
  };

  // Expose to global scope
  window.ChatWidget = ChatWidget;
})();

