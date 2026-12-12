
import { useState } from "react";
import Sidebar from "./components/Sidebar";
import ChatMessage from "./components/ChatMessage";
import ChatInput from "./components/ChatInput";
import {
  Code2,
  Brain,
  Sparkles,
  Layers,
  Menu,
  X
} from "lucide-react";

import "./App.css";

function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const suggestions = [
    {
      icon: <Code2 />,
      title: "Learn Data Structures",
      desc: "Understand arrays, stacks, queues and trees.",
      prompt: "Explain important data structures with examples."
    },
    {
      icon: <Brain />,
      title: "Practice Algorithms",
      desc: "Learn searching and sorting algorithms.",
      prompt: "Teach me Binary Search with a Java example."
    },
    {
      icon: <Layers />,
      title: "Solve Coding Problems",
      desc: "Improve your problem-solving skills.",
      prompt: "Give me an easy Two Sum problem with hints."
    }
  ];

  const sendMessage = async (text = input) => {
    const question = text.trim();

    if (!question || loading) return;

    const userMessage = {
      role: "user",
      content: question
    };
    const updatedMessages = [...messages, userMessage];

    setMessages(prev => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const response = await 
        fetch("http://localhost:5000/api/chat",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            history: updatedMessages
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Request failed");
      }

      setMessages(prev => [
        ...prev,
        {
          role: "assistant",
          content: data.reply
        }
      ]);

    } catch (error) {
      console.error(error);

      setMessages(prev => [
        ...prev,
        {
          role: "assistant",
          content: error instanceof Error ? error.message : "Request failed."
        }
      ]);

    } finally {
      setLoading(false);
    }
  };

  const newChat = () => {
    setMessages([]);
    setInput("");
  };

  return (
    <div className="app-container">

      {sidebarOpen && (
        <Sidebar
          newChat={newChat}
          closeSidebar={() => setSidebarOpen(false)}
        />
      )}

      <main className="main-area">

        <header className="topbar">

          <div className="top-left">
            <button
              className="icon-btn"
              onClick={() => setSidebarOpen(!sidebarOpen)}
            >
              {sidebarOpen ? <X /> : <Menu />}
            </button>

            <div className="brand-small">
              <Code2 size={21} />
              <span>DSA Buddy</span>
            </div>
          </div>

          <div className="model-badge">
            <span className="status-dot"></span>
            Gemini AI
          </div>

        </header>

        <section className="chat-area">

          {messages.length === 0 ? (

            <div className="welcome-screen">

              <div className="hero-icon">
                <Sparkles size={30} />
              </div>

              <h1>
                Master DSA with
                <span> DSA Buddy.</span>
              </h1>

              <p className="welcome-subtitle">
                Your personal AI companion for Data Structures
                and Algorithms. Learn concepts, solve problems
                and prepare for coding interviews.
              </p>

              <div className="suggestion-grid">

                {suggestions.map((item, index) => (
                  <button
                    className="suggestion-card"
                    key={index}
                    onClick={() => sendMessage(item.prompt)}
                  >

                    <div className="suggestion-icon">
                      {item.icon}
                    </div>

                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>

                  </button>
                ))}

              </div>

              <div className="welcome-note">
                <Sparkles size={15} />
                Built for DSA learners
              </div>

            </div>

          ) : (

            <div className="messages-container">

              {messages.map((message, index) => (
                <ChatMessage
                  key={index}
                  message={message}
                />
              ))}

              {loading && (
                <div className="message assistant-message">

                  <div className="avatar ai-avatar">
                    <Sparkles size={17} />
                  </div>

                  <div className="typing">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>

                </div>
              )}

            </div>

          )}

        </section>

        <ChatInput
          input={input}
          setInput={setInput}
          sendMessage={sendMessage}
          loading={loading}
        />

      </main>

    </div>
  );
}

export default App;
