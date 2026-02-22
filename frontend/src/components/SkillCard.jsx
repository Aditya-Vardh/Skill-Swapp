import { Trash2 } from "lucide-react";
import styles from "./SkillCard.module.css";

export const SkillCard = ({ skill, onDelete }) => {
  return (
    <div className={styles.card}>
      <div className={styles.skillInfo}>
        <span className={styles.skillName}>{skill.name}</span>
        <span className={`${styles.type} ${styles[skill.type]}`}>
          {skill.type === "offering" ? "Teaching" : "Learning"}
        </span>
      </div>
      {onDelete && (
        <button
          className={styles.deleteBtn}
          onClick={() => onDelete(skill.id)}
          title="Delete skill"
        >
          <Trash2 size={16} />
        </button>
      )}
    </div>
  );
};
