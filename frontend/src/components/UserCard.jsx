import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { MessageCircle } from "lucide-react";
import styles from "./UserCard.module.css";

const AVATAR_COLORS = [
  "#06B6D4", // cyan
  "#FA8231", // orange
  "#EC4899", // pink
  "#A855F7", // purple
  "#14B8A6", // teal
  "#0EA5E9", // light blue
  "#84CC16", // lime
  "#FF6B6B", // red
  "#8B5CF6", // violet
  "#F97316", // orange-600
];

const getAvatarColor = (userId) => {
  if (!userId) return AVATAR_COLORS[0];
  // Simple hash function to get consistent color for the same user
  const hash = userId.split("").reduce((acc, char) => {
    return acc + char.charCodeAt(0);
  }, 0);
  return AVATAR_COLORS[hash % AVATAR_COLORS.length];
};

export const UserCard = ({ user, onConnect, showEmail = false }) => {
  const navigate = useNavigate();

  if (!user) return null;

  const getInitials = (name) => {
    return name
      ?.split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase() || "U";
  };

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <div className={styles.avatar}>
          {user.profile_picture ? (
            <img src={user.profile_picture} alt={user.full_name} />
          ) : (
            <div 
              className={styles.placeholder}
              style={{ background: getAvatarColor(user.id) }}
            >
              {getInitials(user.full_name)}
            </div>
          )}
        </div>
        <div className={styles.info}>
          <h3 className={styles.name}>{user.full_name}</h3>
          {showEmail && <p className={styles.email}>{user.email}</p>}
        </div>
      </div>

      {user.bio && <p className={styles.bio}>{user.bio}</p>}

      <div className={styles.skills}>
        {user.offering && user.offering.length > 0 && (
          <div className={styles.skillGroup}>
            <h4 className={styles.skillTitle}>Can Teach</h4>
            <div className={styles.skillTags}>
              {user.offering.map((skill) => (
                <span key={skill.id} className={styles.skillTag}>
                  {skill.name}
                </span>
              ))}
            </div>
          </div>
        )}

        {user.learning && user.learning.length > 0 && (
          <div className={styles.skillGroup}>
            <h4 className={styles.skillTitle}>Wants to Learn</h4>
            <div className={styles.skillTags}>
              {user.learning.map((skill) => (
                <span key={skill.id} className={styles.skillTag + " " + styles.learning}>
                  {skill.name}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className={styles.actions}>
        <button
          className={styles.viewBtn}
          onClick={() => navigate(`/profile/${user.id}`)}
        >
          View Profile
        </button>
        <button
          className={styles.connectBtn}
          onClick={() => onConnect(user)}
        >
          <MessageCircle size={16} />
          Connect
        </button>
      </div>
    </div>
  );
};
