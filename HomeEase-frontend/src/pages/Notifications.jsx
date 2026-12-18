import { demoFetch as fetch } from "../services/demoApi";
import { getDemoCustomer } from "../services/demoStore";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Notifications.css";

function Notifications() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [markingRead, setMarkingRead] = useState(null);

  const navigate = useNavigate();

  // Temporary customer ID for development
  const customer = getDemoCustomer();
  const userId = customer.customerId || customer.id;
  const userType = "CUSTOMER";

  // =========================================================
  // FETCH NOTIFICATIONS
  // =========================================================

  const fetchNotifications = async () => {
    try {
      setError("");

      const response = await fetch(
        `http://localhost:8080/api/notifications?userId=${userId}&userType=${userType}`,
      );

      if (!response.ok) {
        throw new Error(`Failed to fetch notifications (${response.status})`);
      }

      const data = await response.json();

      setNotifications(data);
    } catch (error) {
      console.error("Notification fetch error:", error);

      setError(error.message || "Unable to load notifications.");
    } finally {
      setLoading(false);
    }
  };

  // =========================================================
  // INITIAL LOAD + AUTO REFRESH
  // =========================================================

  useEffect(() => {
    fetchNotifications();

    const interval = setInterval(() => {
      fetchNotifications();
    }, 10000);

    return () => {
      clearInterval(interval);
    };
  }, []);

  // =========================================================
  // MARK NOTIFICATION AS READ
  // =========================================================

  const markAsRead = async (notificationId) => {
    try {
      setMarkingRead(notificationId);
      setError("");

      const response = await fetch(
        `http://localhost:8080/api/notifications/${notificationId}/read`,
        {
          method: "PUT",
        },
      );

      if (!response.ok) {
        throw new Error(
          `Failed to mark notification as read (${response.status})`,
        );
      }

      // Refresh notifications after update
      await fetchNotifications();
    } catch (error) {
      console.error("Mark notification error:", error);

      setError(error.message || "Unable to mark notification as read.");
    } finally {
      setMarkingRead(null);
    }
  };

  // =========================================================
  // UNREAD COUNT
  // =========================================================

  const unreadCount = notifications.filter(
    (notification) => !notification.read,
  ).length;

  // =========================================================
  // ERROR SCREEN
  // =========================================================

  if (error && notifications.length === 0) {
    return (
      <div className="notifications-page">
        <div className="notification-loading">
          <div className="empty-icon">⚠️</div>

          <h2>Unable to load notifications</h2>

          <p>{error}</p>

          <button
            className="read-button"
            onClick={() => {
              setError("");
              setLoading(true);
              fetchNotifications();
            }}
          >
            Try again
          </button>
        </div>
      </div>
    );
  }

  // =========================================================
  // LOADING
  // =========================================================

  if (loading) {
    return (
      <div className="notifications-page">
        <div className="notification-loading">
          <div className="notification-loader"></div>

          <p>Loading notifications...</p>
        </div>
      </div>
    );
  }

  // =========================================================
  // MAIN PAGE
  // =========================================================

  return (
    <div className="notifications-page">
      <div className="notifications-container">
        {/* Header */}

        <div className="notifications-header">
          <button className="back-button" onClick={() => navigate(-1)}>
            ← Back
          </button>

          <div>
            <span className="notifications-brand">HomeEase</span>

            <h1>Notifications</h1>

            <p>Stay updated with your service requests.</p>
          </div>

          <div className="unread-badge">
            <span>🔔</span>
            {unreadCount} unread
          </div>
        </div>

        {/* Error */}

        {error && <div className="notification-error">{error}</div>}

        {/* Notification List */}

        <div className="notifications-card">
          {notifications.length === 0 ? (
            <div className="empty-notifications">
              <div className="empty-icon">🔔</div>

              <h2>No notifications</h2>

              <p>You're all caught up. New service updates will appear here.</p>
            </div>
          ) : (
            notifications.map((notification) => (
              <div
                className={`notification-item ${
                  notification.read ? "read" : "unread"
                }`}
                key={notification.notificationId}
              >
                {/* Icon */}

                <div className="notification-icon">
                  {notification.read ? "✓" : "!"}
                </div>

                {/* Content */}

                <div className="notification-content">
                  <div className="notification-title-row">
                    <h3>Service Update</h3>

                    {!notification.read && (
                      <span className="new-badge">NEW</span>
                    )}
                  </div>

                  <p>{notification.message}</p>

                  <span className="notification-time">
                    {notification.createdAt
                      ? new Date(notification.createdAt).toLocaleString()
                      : "Time unavailable"}
                  </span>
                </div>

                {/* Mark Read */}

                {!notification.read && (
                  <button
                    className="read-button"
                    disabled={markingRead === notification.notificationId}
                    onClick={() => markAsRead(notification.notificationId)}
                  >
                    {markingRead === notification.notificationId
                      ? "Updating..."
                      : "Mark as read"}
                  </button>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default Notifications;

