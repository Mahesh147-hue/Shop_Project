import { useState } from "react";
import "./App.css";

function App() {

  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {

    if (!message.trim() || loading) return;

    const userMessage = message;

    setMessages(prev => [
      ...prev,
      {
        role: "user",
        content: userMessage
      }
    ]);

    setMessage("");
    setLoading(true);

    try {

      const response = await fetch(
        `http://localhost:8080/api/ai/chat?message=${encodeURIComponent(userMessage)}`
      );

      if (!response.ok) {
        throw new Error("Failed to get AI response");
      }

      const data = await response.text();

      setMessages(prev => [
        ...prev,
        {
          role: "ai",
          content: data
        }
      ]);

    } catch (error) {

      setMessages(prev => [
        ...prev,
        {
          role: "ai",
          content: "⚠️ Unable to connect to Spring AI."
        }
      ]);

    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {

    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }

  };

  return (
    <div className="app">

      {/* Sidebar */}

      <aside className="sidebar">

        <div className="logo">
          <div className="logo-icon">✦</div>
          <div>
            <h2>Spring AI</h2>
            <span>Assistant</span>
          </div>
        </div>

        <button
          className="new-chat"
          onClick={() => setMessages([])}
        >
          + New Chat
        </button>

        <div className="sidebar-section">

          <span className="section-title">
            AI ASSISTANT
          </span>

          <div className="menu-item active">
            <span>💬</span>
            Chat
          </div>

        </div>

        <div className="sidebar-bottom">

          <div className="status">
            <span className="status-dot"></span>

            <div>
              <strong>Spring AI</strong>
              <small>Connected</small>
            </div>
          </div>

        </div>

      </aside>


      {/* Main */}

      <main className="main">

        {/* Header */}

        <header className="header">

          <div>
            <h1>AI Assistant</h1>
            <p>Powered by Spring AI + Gemini</p>
          </div>

          <div className="online">
            <span></span>
            Online
          </div>

        </header>


        {/* Chat */}

        <section className="chat">

          {messages.length === 0 ? (

            <div className="welcome">

              <div className="ai-avatar large">
                ✦
              </div>

              <h2>
                How can I help you?
              </h2>

              <p>
                Ask me anything and I'll generate a response
                using Spring AI.
              </p>

              <div className="suggestions">

                <button
                  onClick={() =>
                    setMessage("Explain Spring Boot in simple words")
                  }
                >
                  Explain Spring Boot
                </button>

                <button
                  onClick={() =>
                    setMessage("What is dependency injection?")
                  }
                >
                  What is Dependency Injection?
                </button>

                <button
                  onClick={() =>
                    setMessage("Explain Java interfaces")
                  }
                >
                  Explain Java Interfaces
                </button>

              </div>

            </div>

          ) : (

            <div className="messages">

              {messages.map((msg, index) => (

                <div
                  className={`message-row ${msg.role}`}
                  key={index}
                >

                  {msg.role === "ai" && (
                    <div className="ai-avatar">
                      ✦
                    </div>
                  )}

                  <div className="message">

                    <div className="message-label">

                      {msg.role === "user"
                        ? "You"
                        : "Spring AI"}

                    </div>

                    <div className="message-content">
                      {msg.content}
                    </div>

                  </div>

                </div>

              ))}


              {loading && (

                <div className="message-row ai">

                  <div className="ai-avatar">
                    ✦
                  </div>

                  <div className="message">

                    <div className="message-label">
                      Spring AI
                    </div>

                    <div className="typing">

                      <span></span>
                      <span></span>
                      <span></span>

                    </div>

                  </div>

                </div>

              )}

            </div>

          )}

        </section>


        {/* Input */}

        <div className="input-area">

          <div className="input-box">

            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask Spring AI anything..."
              rows="1"
            />

            <button
              className="send-button"
              onClick={sendMessage}
              disabled={loading || !message.trim()}
            >
              ➤
            </button>

          </div>

          <p className="input-hint">
            Press Enter to send • Shift + Enter for new line
          </p>

        </div>

      </main>

    </div>
  );
}

export default App;