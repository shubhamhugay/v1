import { useEffect, useState } from "react";
import api from "../api/axios";
import "./VendorDashboard.css"; // Import scoped CSS

export default function VendorDashboard() {
  const [inbox, setInbox] = useState([]);
  const [activeUser, setActiveUser] = useState(null);
  const [messages, setMessages] = useState([]);
  const [messageText, setMessageText] = useState("");
  const [jobs, setJobs] = useState([]);

  // Load inbox (customers who chatted)
  useEffect(() => {
    api.get("/messages/inbox").then((res) => setInbox(res.data));
  }, []);

  // Load conversation
  useEffect(() => {
    if (!activeUser) return;

    // Fetch immediately
    const fetchMsgs = async () => {
      try {
        const res = await api.get(`/messages/conversation/${activeUser}`);
        setMessages(res.data);
      } catch (err) {
        console.error("Error fetching chat", err);
      }
    };
    fetchMsgs();

    // Optional: Poll every 5s
    const interval = setInterval(fetchMsgs, 5000);
    return () => clearInterval(interval);
  }, [activeUser]);

  // Load vendor jobs
  useEffect(() => {
    api.get("/jobs/vendor").then((res) => setJobs(res.data));
  }, []);

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!messageText.trim()) return;

    try {
      await api.post("/messages", {
        receiverId: activeUser,
        messageText,
      });

      setMessageText("");
      const res = await api.get(`/messages/conversation/${activeUser}`);
      setMessages(res.data);
    } catch (error) {
      alert("Message failed to send");
    }
  };

  const updateJobStatus = async (jobId, status) => {
    try {
      await api.put(`/jobs/${jobId}/status`, { status });
      const res = await api.get("/jobs/vendor");
      setJobs(res.data);
    } catch (error) {
      alert("Failed to update status");
    }
  };

  return (
    <div className="vendor-dashboard-container">
      {/* LEFT PANEL: Inbox */}
      <div className="vendor-sidebar">
        <div className="panel-header">
          <h3>Client Messages</h3>
        </div>
        <div className="user-list">
          {inbox.length === 0 && (
            <p className="empty-state">No messages yet.</p>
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
                <span className="user-role">Customer</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CENTER PANEL: Chat */}
      <div className="vendor-main">
        {activeUser ? (
          <>
            <div className="chat-header">
              <h3>Live Chat</h3>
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
            <p>Select a client to view messages</p>
          </div>
        )}
      </div>

      {/* RIGHT PANEL: Job Requests */}
      <div className="vendor-right-panel">
        <div className="panel-header">
          <h3>Job Board</h3>
        </div>
        <div className="job-list">
          {jobs.length === 0 && <p className="empty-state">No job requests.</p>}
          {jobs.map((job) => (
            <div key={job._id} className="job-card">
              <div className="job-header">
                <strong>{job.title}</strong>
                <span className={`status-badge ${job.status.toLowerCase()}`}>
                  {job.status}
                </span>
              </div>

              <p className="job-desc">
                {job.description || "No description provided."}
              </p>

              {/* Action Buttons based on Status */}
              <div className="job-actions">
                {job.status === "PENDING" && (
                  <>
                    <button
                      className="btn-accept"
                      onClick={() => updateJobStatus(job._id, "ACCEPTED")}
                    >
                      Accept
                    </button>
                    <button
                      className="btn-reject"
                      onClick={() => updateJobStatus(job._id, "REJECTED")}
                    >
                      Reject
                    </button>
                  </>
                )}

                {job.status === "ACCEPTED" && (
                  <button
                    className="btn-complete"
                    onClick={() => updateJobStatus(job._id, "COMPLETED")}
                  >
                    Mark Completed
                  </button>
                )}

                {/* Visual indicator for completed/rejected */}
                {(job.status === "COMPLETED" || job.status === "REJECTED") && (
                  <span className="status-text">
                    Job is {job.status.toLowerCase()}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
