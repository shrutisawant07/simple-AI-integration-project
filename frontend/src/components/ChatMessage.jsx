
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import {
  User,
  Sparkles
} from "lucide-react";

function ChatMessage({ message }) {

  const isUser = message.role === "user";

  return (

    <div
      className={`message ${
        isUser ? "user-message" : "assistant-message"
      }`}
    >

      <div
        className={`avatar ${
          isUser ? "user-avatar-chat" : "ai-avatar"
        }`}
      >
        {isUser
          ? <User size={17} />
          : <Sparkles size={17} />
        }
      </div>

      <div className="message-content">

        <div className="message-author">
          {isUser ? "You" : "DSA Buddy"}
        </div>

        <div className="message-text">

          {isUser ? (

            <p>{message.content}</p>

          ) : (

            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
            >
              {message.content || ""}
            </ReactMarkdown>

          )}

        </div>

      </div>

    </div>

  );
}

export default ChatMessage;
