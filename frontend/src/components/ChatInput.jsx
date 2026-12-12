
import {
  Send,
  Sparkles
} from "lucide-react";

function ChatInput({
  input,
  setInput,
  sendMessage,
  loading
}) {

  const handleKeyDown = (e) => {

    if (
      e.key === "Enter" &&
      !e.shiftKey
    ) {
      e.preventDefault();
      sendMessage();
    }

  };

  return (

    <div className="input-section">

      <div className="input-wrapper">

        <textarea
          placeholder="Ask anything about Data Structures & Algorithms..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          rows={1}
        />

        <button
          className="send-btn"
          onClick={() => sendMessage()}
          disabled={!input.trim() || loading}
        >
          <Send size={19} />
        </button>

      </div>

      <div className="input-footer">

        <span>
          <Sparkles size={13} />
          Powered by Gemini AI
        </span>

        <span>
          DSA-focused learning assistant
        </span>

      </div>

    </div>

  );

}

export default ChatInput;
