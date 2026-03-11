import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Menu, X, LogOut, Home, Users, MessageSquare, User } from "lucide-react";
import styles from "./Header.module.css";

export const Header = () => {
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userId");
    navigate("/landing");
  };

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.logo} onClick={() => navigate("/dashboard")}>
          <div className={styles.logoIcon}>💡</div>
          <span>Skill Swap</span>
        </div>

        <nav className={`${styles.nav} ${mobileMenuOpen ? styles.open : ""}`}>
          <a href="/dashboard" className={styles.navLink}>
            <Home size={18} />
            <span>Dashboard</span>
          </a>
          <a href="/discover" className={styles.navLink}>
            <Users size={18} />
            <span>Discover</span>
          </a>
          <a href="/requests" className={styles.navLink}>
            <MessageSquare size={18} />
            <span>Requests</span>
          </a>
          <a href="/profile" className={styles.navLink}>
            <User size={18} />
            <span>Profile</span>
          </a>
        </nav>

        <div className={styles.actions}>
          <button className={styles.logoutBtn} onClick={handleLogout}>
            <LogOut size={18} />
            <span>Logout</span>
          </button>
        </div>

        <button
          className={styles.mobileMenuBtn}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </header>
  );
};
