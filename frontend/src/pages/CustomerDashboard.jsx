import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import api from "../api/axios";
import "./CustomerDashboard.css"; // Import scoped CSS

export default function CustomerDashboard() {
  const [searchParams] = useSearchParams();
  const chatWith = searchParams.get("chatWith");

  const [inbox, setInbox] = useState([]);
  const [messages, setMessages] = useState([]);
  const [activeUser, setActiveUser] = useState(chatWith);
  const [messageText, setMessageText] = useState("");
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(false);

  // Load inbox
  useEffect(() => {
    api.get("/messages/inbox").then((res) => setInbox(res.data));
  }, []);

  // Load conversation
  useEffect(() => {
    if (!activeUser) return;
    const fetchMsgs = async () => {
      try {
        const res = await api.get(`/messages/conversation/${activeUser}`);
        setMessages(res.data);
      } catch (error) {
        console.error("Error loading chat", error);
      }
    };
    fetchMsgs();

    // Optional: Poll for new messages every 5 seconds
    const interval = setInterval(fetchMsgs, 5000);
    return () => clearInterval(interval);
  }, [activeUser]);

  // Load customer jobs
  useEffect(() => {
    api.get("/jobs/customer").then((res) => setJobs(res.data));
  }, []);

  const sendMessage = async (e) => {
    e.preventDefault(); // Prevent form reload
    if (!messageText.trim()) return;

    try {
      await api.post("/messages", {
        receiverId: activeUser,
        messageText,
      });

      setMessageText("");
      // Refresh chat immediately
      const res = await api.get(`/messages/conversation/${activeUser}`);
      setMessages(res.data);
    } catch (error) {
      alert("Failed to send message");
    }
  };

  const createJob = async () => {
    const title = prompt("Job title");
    if (!title) return;
    const description = prompt("Job description");
    const address = prompt("Address");
    const preferredDate = prompt("Preferred date (YYYY-MM-DD)");

    if (!title || !description) return;

    try {
      await api.post("/jobs", {
        vendorId: activeUser,
        title,
        description,
        address,
        preferredDate,
      });

      alert("Job created successfully");
      const res = await api.get("/jobs/customer");
      setJobs(res.data);
    } catch (error) {
      alert("Error creating job");
    }
  };

  return (
    <div className="dashboard-container">
      {/* LEFT PANEL: Sidebar */}
      <div className="dashboard-sidebar">
        <div className="panel-header">
          <h3>Inbox</h3>
        </div>
        <div className="user-list">
          {inbox.length === 0 && (
            <p className="empty-state">No contacts yet.</p>
          )}
          {inbox.map((user) => (
            <div
              key={user._id}
              className={`user-item ${activeUser === user._id ? "active" : ""}`}
              onClick={() => setActiveUser(user._id)}
            >
              <div className="avatar-circle">{user.name.charAt(0)}</div>
              <div className="user-info">
                <span className="user-name">{user.name}</span>
                <span className="user-status">Tap to chat</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CENTER PANEL: Chat Area */}
      <div className="dashboard-main">
        {activeUser ? (
          <>
            <div className="chat-header">
              <h3>Chat Conversation</h3>
              <button onClick={createJob} className="action-btn">
                + Create Job
              </button>
            </div>

            <div className="messages-area">
              {messages.length === 0 && (
                <div className="empty-chat">Start the conversation...</div>
              )}
              {messages.map((msg) => (
                <div key={msg._id} className="message-bubble">
                  {msg.messageText}
                </div>
              ))}
            </div>

            <form className="input-area" onSubmit={sendMessage}>
              <input
                value={messageText}
                onChange={(e) => setMessageText(e.target.value)}
                placeholder="Type your message..."
              />
              <button type="submit">Send</button>
            </form>
          </>
        ) : (
          <div className="no-chat-selected">
            <p>Select a contact to start chatting</p>
          </div>
        )}
      </div>

      {/* RIGHT PANEL: Jobs */}
      <div className="dashboard-right-panel">
        <div className="panel-header">
          <h3>My Jobs</h3>
        </div>
        <div className="job-list">
          {jobs.length === 0 && <p className="empty-state">No active jobs.</p>}
          {jobs.map((job) => (
            <div key={job._id} className="job-card">
              <div className="job-header">
                <strong>{job.title}</strong>
                <span className={`status-badge ${job.status.toLowerCase()}`}>
                  {job.status}
                </span>
              </div>
              <p className="job-desc">{job.description}</p>
              <div className="job-meta">
                <span>📍 {job.address || "No address"}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
