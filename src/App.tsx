import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MessageSquare,
  Cpu,
  StickyNote,
  Terminal,
  Settings,
  User,
  Send,
  Zap,
  Shield,
  Search
} from "lucide-react";

type Tab = "dashboard" | "chat" | "notes" | "system";

function App() {
  const [activeTab, setActiveTab] = useState<Tab>("dashboard");
  const [note, setNote] = useState("");
  const [chatInput, setChatInput] = useState("");
  const [messages, setMessages] = useState<{ role: "user" | "jules"; text: string }[]>([
    { role: "jules", text: "Hello! I'm Jules. How can I assist you today?" }
  ]);
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const handleSendChat = () => {
    if (!chatInput.trim()) return;
    const newMessages = [...messages, { role: "user" as const, text: chatInput }];
    setMessages(newMessages);
    setChatInput("");

    // Mock response
    setTimeout(() => {
      setMessages([...newMessages, { role: "jules", text: "I'm processing your request. As an elite engineer, I ensure everything is perfect!" }]);
    }, 1000);
  };

  return (
    <div className="app-container">
      <nav className="sidebar">
        <div className="sidebar-logo">
          <div className="logo-icon">J</div>
          <span>JULES</span>
        </div>
        <div className="nav-items">
          <button className={activeTab === "dashboard" ? "active" : ""} onClick={() => setActiveTab("dashboard")}>
            <Cpu size={20} /> <span>Dashboard</span>
          </button>
          <button className={activeTab === "chat" ? "active" : ""} onClick={() => setActiveTab("chat")}>
            <MessageSquare size={20} /> <span>Jules Chat</span>
          </button>
          <button className={activeTab === "notes" ? "active" : ""} onClick={() => setActiveTab("notes")}>
            <StickyNote size={20} /> <span>Quick Notes</span>
          </button>
          <button className={activeTab === "system" ? "active" : ""} onClick={() => setActiveTab("system")}>
            <Terminal size={20} /> <span>System</span>
          </button>
        </div>
        <div className="sidebar-footer">
          <button><Settings size={20} /></button>
          <button><User size={20} /></button>
        </div>
      </nav>

      <main className="content">
        <header className="top-bar">
          <div className="search-bar">
            <Search size={18} />
            <input type="text" placeholder="Search for anything..." />
          </div>
          <div className="status-info">
            <span className="time">{time.toLocaleTimeString()}</span>
            <div className="status-dot"></div>
          </div>
        </header>

        <div className="tab-content">
          <AnimatePresence mode="wait">
            {activeTab === "dashboard" && (
              <motion.div
                key="dashboard"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="dashboard-view"
              >
                <h1>Welcome back, Engineer</h1>
                <div className="stats-grid">
                  <div className="stat-card">
                    <Zap className="icon-blue" />
                    <h3>Performance</h3>
                    <p>System operating at 99.9% efficiency.</p>
                  </div>
                  <div className="stat-card">
                    <Shield className="icon-green" />
                    <h3>Security</h3>
                    <p>All protocols active and secured.</p>
                  </div>
                  <div className="stat-card">
                    <Cpu className="icon-purple" />
                    <h3>Intelligence</h3>
                    <p>Neural core is ready for tasks.</p>
                  </div>
                </div>

                <div className="recent-activity">
                  <h2>Recent Activity</h2>
                  <div className="activity-item">
                    <div className="dot blue"></div>
                    <span>System initialized successfully</span>
                    <span className="timestamp">2 mins ago</span>
                  </div>
                  <div className="activity-item">
                    <div className="dot green"></div>
                    <span>Security patches applied</span>
                    <span className="timestamp">1 hour ago</span>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === "chat" && (
              <motion.div
                key="chat"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="chat-view"
              >
                <div className="chat-messages">
                  {messages.map((msg, i) => (
                    <div key={i} className={`message ${msg.role}`}>
                      <div className="avatar">{msg.role === "jules" ? "J" : "U"}</div>
                      <div className="text">{msg.text}</div>
                    </div>
                  ))}
                </div>
                <div className="chat-input-area">
                  <input
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSendChat()}
                    placeholder="Ask Jules anything..."
                  />
                  <button onClick={handleSendChat}><Send size={18} /></button>
                </div>
              </motion.div>
            )}

            {activeTab === "notes" && (
              <motion.div
                key="notes"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="notes-view"
              >
                <h2>Quick Notes</h2>
                <textarea
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Type your thoughts here... Jules will keep them safe."
                />
                <div className="notes-actions">
                  <button className="primary">Save Note</button>
                  <button className="secondary">Clear</button>
                </div>
              </motion.div>
            )}

            {activeTab === "system" && (
              <motion.div
                key="system"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="system-view"
              >
                <div className="terminal-header">
                  <div className="terminal-dot red"></div>
                  <div className="terminal-dot yellow"></div>
                  <div className="terminal-dot green"></div>
                  <span>jules-core-terminal</span>
                </div>
                <div className="terminal-body">
                  <p>$ jules --status</p>
                  <p className="success">CORE: ACTIVE</p>
                  <p>$ uptime</p>
                  <p>15:24:01 up 42 days, 1:23, 1 user, load average: 0.08, 0.03, 0.01</p>
                  <p>$ whoami</p>
                  <p>jules_engineer</p>
                  <p className="cursor">_</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}

export default App;
