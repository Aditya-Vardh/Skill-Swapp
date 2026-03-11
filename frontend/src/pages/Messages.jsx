import { useState, useEffect, useRef } from "react";
import { useParams } from "react-router-dom";
import { Send, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { apiClient, userService } from "../services/api";
import { Header } from "../components/Header";
import { useNotification } from "../components/Notification";
import styles from "./Messages.module.css";

export const Messages = () => {
  const { requestId } = useParams();
  const navigate = useNavigate();
  const currentUserId = localStorage.getItem("userId");
  const { notify } = useNotification();
  
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [otherUser, setOtherUser] = useState(null);
  const [request, setRequest] = useState(null);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    loadConversation();
    const interval = setInterval(loadMessages, 2000); // Poll every 2 seconds
    return () => clearInterval(interval);
  }, [requestId]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const loadConversation = async () => {
    try {
      setLoading(true);
      const response = await apiClient.get(`/requests/${requestId}`);
      const req = response.data;
      setRequest(req);

      // Check if accepted
      if (req.status !== "accepted") {
        notify("This conversation is not available for this request status", "error");
        navigate("/requests");
        return;
      }

      // Get the other user
      const otherUserId = req.from_user_id === currentUserId ? req.to_user_id : req.from_user_id;
      const userResponse = await userService.getProfile(otherUserId);
      setOtherUser(userResponse.data);

      await loadMessages();
    } catch (error) {
      console.error("Failed to load conversation:", error);
      notify("Failed to load conversation", "error");
    } finally {
      setLoading(false);
    }
  };

  const loadMessages = async () => {
    try {
      const response = await apiClient.get(`/messages/request/${requestId}`);
      setMessages(response.data);
    } catch (error) {
      console.error("Failed to load messages:", error);
    }
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    try {
      await apiClient.post("/messages/send", {
        connection_request_id: requestId,
        message_text: newMessage,
      });
      setNewMessage("");
      await loadMessages();
    } catch (error) {
      console.error("Failed to send message:", error);
      const errMsg =
        error.response?.data?.error || "Failed to send message";
      notify(errMsg, "error");
    }
  };

  if (loading) {
    return (
      <div className={styles.container}>
        <Header />
        <div className={styles.loading}>Loading conversation...</div>
      </div>
    );
  }

  if (!otherUser) {
    return (
      <div className={styles.container}>
        <Header />
        <div className={styles.empty}>User not found</div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <Header />

      <main className={styles.main}>
        <div className={styles.chatWrapper}>
          {/* Chat Header */}
          <div className={styles.chatHeader}>
            <button className={styles.backBtn} onClick={() => navigate("/requests")}>
              <ArrowLeft size={20} />
            </button>
            <div className={styles.userInfo}>
              <h2>{otherUser.full_name}</h2>
              <p className={styles.skillExchange}>
                You can teach <strong>{request?.offer_skill}</strong> • Learning <strong>{request?.want_skill}</strong>
              </p>
            </div>
          </div>

          {/* Messages Container */}
          <div className={styles.messagesContainer}>
            {messages.length === 0 ? (
              <div className={styles.emptyChat}>
                <p>👋 Start the conversation!</p>
                <p className={styles.emptySubtext}>Begin discussing your skill exchange</p>
              </div>
            ) : (
              messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`${styles.message} ${
                    msg.sender_id === currentUserId ? styles.sent : styles.received
                  }`}
                >
                  <div className={styles.messageBubble}>
                    <p>{msg.message_text}</p>
                    <span className={styles.timestamp}>
                      {new Date(msg.created_at).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  </div>
                </div>
              ))
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Message Input */}
          <form onSubmit={handleSendMessage} className={styles.inputForm}>
            <input
              type="text"
              placeholder="Type your message..."
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              className={styles.messageInput}
            />
            <button type="submit" className={styles.sendBtn}>
              <Send size={20} />
            </button>
          </form>
        </div>
      </main>
    </div>
  );
};
