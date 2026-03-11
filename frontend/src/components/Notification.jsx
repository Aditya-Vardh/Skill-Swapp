import React, { createContext, useContext, useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import styles from "./Notification.module.css";

const NotificationContext = createContext();

export const NotificationProvider = ({ children }) => {
  const [notif, setNotif] = useState({ message: "", type: "", visible: false });
  const location = useLocation();

  const notify = (message, type = "success", duration = 3000) => {
    setNotif({ message, type, visible: true });
    setTimeout(() => {
      setNotif((v) => ({ ...v, visible: false }));
    }, duration);
  };

  // hide any notification when the route changes
  useEffect(() => {
    if (notif.visible) {
      setNotif((v) => ({ ...v, visible: false }));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname]);

  return (
    <NotificationContext.Provider value={{ notify }}>
      {children}
      {notif.visible && (
        <div className={`${styles.toast} ${styles[notif.type]}`}>
          {notif.message}
        </div>
      )}
    </NotificationContext.Provider>
  );
};

export const useNotification = () => {
  return useContext(NotificationContext);
};
