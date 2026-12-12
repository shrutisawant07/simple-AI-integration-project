
import {
  Code2,
  Plus,
  MessageSquare,
  X
} from "lucide-react";

function Sidebar({ newChat, closeSidebar }) {

  return (
    <aside className="sidebar">

      <div className="sidebar-header">

        <div className="brand">
          <div className="brand-logo">
            <Code2 size={22} />
          </div>

          <span>DSA Buddy</span>
        </div>

        <button
          className="icon-btn mobile-close"
          onClick={closeSidebar}
        >
          <X size={19} />
        </button>

      </div>

      <button
        className="new-chat-btn"
        onClick={newChat}
      >
        <Plus size={18} />
        New Chat
      </button>

      <div className="sidebar-label">
        YOUR WORKSPACE
      </div>

      <div className="history-placeholder">
        <MessageSquare size={17} />
        <span>Start a new conversation</span>
      </div>

      <div className="sidebar-bottom">

        <div className="user-avatar">
          S
        </div>

        <div className="user-details">
          <strong>DSA Learner</strong>
          <span>Keep learning, keep growing</span>
        </div>

      </div>

    </aside>
  );
}

export default Sidebar;
