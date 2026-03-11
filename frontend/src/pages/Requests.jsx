import { useState, useEffect } from "react";
import { CheckCircle, XCircle, Clock, MessageCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { requestService, userService } from "../services/api";
import { Header } from "../components/Header";
import styles from "./Requests.module.css";

export const Requests = () => {
  const userId = localStorage.getItem("userId");
  const navigate = useNavigate();
  const [tab, setTab] = useState("received");
  const [sentRequests, setSentRequests] = useState([]);
  const [receivedRequests, setReceivedRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [userMap, setUserMap] = useState({});

  // Get requests by status
  const getPendingRequests = (requests) => requests.filter(r => r.status === "pending");
  const getAcceptedRequests = (requests) => requests.filter(r => r.status === "accepted");
  const getRejectedRequests = (requests) => requests.filter(r => r.status === "rejected");

  useEffect(() => {
    loadRequests();
  }, []);

  const loadRequests = async () => {
    setLoading(true);
    try {
      const [sent, received] = await Promise.all([
        requestService.getSentRequests(userId),
        requestService.getReceivedRequests(userId),
      ]);

      setSentRequests(sent.data);
      setReceivedRequests(received.data);

      // Load user details
      const userIds = [
        ...new Set([
          ...sent.data.map((r) => r.to_user_id),
          ...received.data.map((r) => r.from_user_id),
        ]),
      ];

      const userDetails = {};
      for (const id of userIds) {
        try {
          const response = await userService.getProfile(id);
          userDetails[id] = response.data;
        } catch (error) {
          console.error(`Failed to load user ${id}`);
        }
      }
      setUserMap(userDetails);
    } catch (error) {
      console.error("Failed to load requests:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleAccept = async (requestId) => {
    try {
      await requestService.acceptRequest(requestId);
      loadRequests();
    } catch (error) {
      console.error("Failed to accept request:", error);
    }
  };

  const handleReject = async (requestId) => {
    try {
      await requestService.rejectRequest(requestId);
      loadRequests();
    } catch (error) {
      console.error("Failed to reject request:", error);
    }
  };

  const handleCancel = async (requestId) => {
    try {
      await requestService.rejectRequest(requestId);
      loadRequests();
    } catch (error) {
      console.error("Failed to cancel request:", error);
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case "pending":
        return (
          <span className={`${styles.badge} ${styles.pending}`}>
            <Clock size={14} /> Pending
          </span>
        );
      case "accepted":
        return (
          <span className={`${styles.badge} ${styles.accepted}`}>
            <CheckCircle size={14} /> Accepted
          </span>
        );
      case "rejected":
        return (
          <span className={`${styles.badge} ${styles.rejected}`}>
            <XCircle size={14} /> Rejected
          </span>
        );
      default:
        return null;
    }
  };

  if (loading) {
    return (
      <div className={styles.container}>
        <Header />
        <div className={styles.loading}>Loading requests...</div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <Header />

      <main className={styles.main}>
        <div className={styles.content}>
          <div className={styles.header}>
            <h1>Connection Requests</h1>
            <p>Manage your skill exchange requests</p>
          </div>

          <div className={styles.tabs}>
            <button
              className={`${styles.tab} ${tab === "received" ? styles.active : ""}`}
              onClick={() => setTab("received")}
            >
              Received ({getPendingRequests(receivedRequests).length})
            </button>
            <button
              className={`${styles.tab} ${tab === "sent" ? styles.active : ""}`}
              onClick={() => setTab("sent")}
            >
              Sent ({getPendingRequests(sentRequests).length})
            </button>
            <button
              className={`${styles.tab} ${tab === "accepted" ? styles.active : ""}`}
              onClick={() => setTab("accepted")}
            >
              Accepted ({getAcceptedRequests([...sentRequests, ...receivedRequests]).length})
            </button>
            <button
              className={`${styles.tab} ${tab === "rejected" ? styles.active : ""}`}
              onClick={() => setTab("rejected")}
            >
              Rejected ({getRejectedRequests([...sentRequests, ...receivedRequests]).length})
            </button>
          </div>

          <div className={styles.requestsList}>
            {tab === "received" ? (
              getPendingRequests(receivedRequests).length === 0 ? (
                <div className={styles.empty}>No pending received requests</div>
              ) : (
                getPendingRequests(receivedRequests).map((request) => {
                  const sender = userMap[request.from_user_id];
                  return (
                    <div key={request.id} className={styles.requestCard}>
                      <div className={styles.cardHeader}>
                        <div className={styles.userInfo}>
                          <h3>
                            {sender?.full_name || "Unknown User"}
                          </h3>
                          {request.status === "accepted" && request.from_user_email ? (
                            <p className={styles.email}>
                              {request.from_user_email}
                            </p>
                          ) : request.status === "accepted" ? (
                            <p className={styles.email}>
                              {sender?.email}
                            </p>
                          ) : null}
                        </div>
                        {getStatusBadge(request.status)}
                      </div>

                      <div className={styles.exchange}>
                        <div className={styles.skillBox}>
                          <span className={styles.label}>Offers</span>
                          <span className={styles.skillName}>
                            {request.offer_skill}
                          </span>
                        </div>
                        <div className={styles.arrow}>↔</div>
                        <div className={styles.skillBox}>
                          <span className={styles.label}>Wants</span>
                          <span className={styles.skillName}>
                            {request.want_skill}
                          </span>
                        </div>
                      </div>

                      {request.status === "pending" && (
                        <div className={styles.actions}>
                          <button
                            className={styles.acceptBtn}
                            onClick={() => handleAccept(request.id)}
                          >
                            Accept
                          </button>
                          <button
                            className={styles.rejectBtn}
                            onClick={() => handleReject(request.id)}
                          >
                            Reject
                          </button>
                        </div>
                      )}

                      {request.status === "accepted" && (
                        <div className={styles.actions}>
                          <button
                            className={styles.chatBtn}
                            onClick={() => navigate(`/messages/${request.id}`)}
                          >
                            <MessageCircle size={16} />
                            Chat
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })
              )
            ) : tab === "sent" ? (
              getPendingRequests(sentRequests).length === 0 ? (
                <div className={styles.empty}>No pending sent requests</div>
              ) : (
                getPendingRequests(sentRequests).map((request) => {
                  const receiver = userMap[request.to_user_id];
                  return (
                    <div key={request.id} className={styles.requestCard}>
                      <div className={styles.cardHeader}>
                        <div className={styles.userInfo}>
                          <h3>
                            {receiver?.full_name || "Unknown User"}
                          </h3>
                          {request.status === "accepted" && request.to_user_email ? (
                            <p className={styles.email}>
                              {request.to_user_email}
                            </p>
                          ) : request.status === "accepted" ? (
                            <p className={styles.email}>
                              {receiver?.email}
                            </p>
                          ) : null}
                        </div>
                        {getStatusBadge(request.status)}
                      </div>

                      <div className={styles.exchange}>
                        <div className={styles.skillBox}>
                          <span className={styles.label}>You Offer</span>
                          <span className={styles.skillName}>
                            {request.offer_skill}
                          </span>
                        </div>
                        <div className={styles.arrow}>↔</div>
                        <div className={styles.skillBox}>
                          <span className={styles.label}>You Want</span>
                          <span className={styles.skillName}>
                            {request.want_skill}
                          </span>
                        </div>
                      </div>

                      {request.status === "pending" && (
                        <div className={styles.actions}>
                          <button
                            className={styles.cancelBtn}
                            onClick={() => handleCancel(request.id)}
                          >
                            Cancel
                          </button>
                        </div>
                      )}

                      {request.status === "accepted" && (
                        <div className={styles.actions}>
                          <button
                            className={styles.chatBtn}
                            onClick={() => navigate(`/messages/${request.id}`)}
                          >
                            <MessageCircle size={16} />
                            Chat
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })
              )
            ) : tab === "accepted" ? (
              getAcceptedRequests([...sentRequests, ...receivedRequests]).length === 0 ? (
                <div className={styles.empty}>No accepted requests yet</div>
              ) : (
                getAcceptedRequests([...sentRequests, ...receivedRequests]).map((request) => {
                  const otherUser = request.to_user_id ? userMap[request.to_user_id] : userMap[request.from_user_id];
                  const isOutgoing = sentRequests.find(r => r.id === request.id);
                  return (
                    <div key={request.id} className={styles.requestCard}>
                      <div className={styles.cardHeader}>
                        <div className={styles.userInfo}>
                          <h3>
                            {otherUser?.full_name || "Unknown User"}
                          </h3>
                          <p className={styles.email}>
                            {request.from_user_email || request.to_user_email || otherUser?.email}
                          </p>
                        </div>
                        {getStatusBadge(request.status)}
                      </div>

                      <div className={styles.exchange}>
                        <div className={styles.skillBox}>
                          <span className={styles.label}>{isOutgoing ? "You Offer" : "Offers"}</span>
                          <span className={styles.skillName}>
                            {request.offer_skill}
                          </span>
                        </div>
                        <div className={styles.arrow}>↔</div>
                        <div className={styles.skillBox}>
                          <span className={styles.label}>{isOutgoing ? "You Want" : "Wants"}</span>
                          <span className={styles.skillName}>
                            {request.want_skill}
                          </span>
                        </div>
                      </div>

                      <div className={styles.actions}>
                        <button
                          className={styles.chatBtn}
                          onClick={() => navigate(`/messages/${request.id}`)}
                        >
                          <MessageCircle size={16} />
                          Chat
                        </button>
                      </div>
                    </div>
                  );
                })
              )
            ) : tab === "rejected" ? (
              getRejectedRequests([...sentRequests, ...receivedRequests]).length === 0 ? (
                <div className={styles.empty}>No rejected requests</div>
              ) : (
                getRejectedRequests([...sentRequests, ...receivedRequests]).map((request) => {
                  const otherUser = request.to_user_id ? userMap[request.to_user_id] : userMap[request.from_user_id];
                  return (
                    <div key={request.id} className={styles.requestCard}>
                      <div className={styles.cardHeader}>
                        <div className={styles.userInfo}>
                          <h3>
                            {otherUser?.full_name || "Unknown User"}
                          </h3>
                        </div>
                        {getStatusBadge(request.status)}
                      </div>

                      <div className={styles.exchange}>
                        <div className={styles.skillBox}>
                          <span className={styles.label}>Offers</span>
                          <span className={styles.skillName}>
                            {request.offer_skill}
                          </span>
                        </div>
                        <div className={styles.arrow}>↔</div>
                        <div className={styles.skillBox}>
                          <span className={styles.label}>Wants</span>
                          <span className={styles.skillName}>
                            {request.want_skill}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })
              )
            ) : null}
          </div>
        </div>
      </main>
    </div>
  );
};
