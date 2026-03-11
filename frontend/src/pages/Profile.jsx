import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { Edit2, Save, Lightbulb, BookOpen, Users, MessageSquare, CheckCircle } from "lucide-react";
import { userService } from "../services/api";
import { SkillCard } from "../components/SkillCard";
import { Header } from "../components/Header";
import styles from "./Profile.module.css";

export const Profile = () => {
  const { id: profileUserId } = useParams();
  const currentUserId = localStorage.getItem("userId");
  const userId = profileUserId || currentUserId;
  const isOwnProfile = userId === currentUserId;

  const [user, setUser] = useState(null);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    bio: "",
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProfile();
  }, [userId]);

  const loadProfile = async () => {
    try {
      const response = await userService.getProfile(userId);
      setUser(response.data);
      setFormData({
        fullName: response.data.full_name || "",
        bio: response.data.bio || "",
      });
    } catch (error) {
      console.error("Failed to load profile:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await userService.updateProfile(userId, {
        fullName: formData.fullName,
        bio: formData.bio,
      });
      setEditing(false);
      loadProfile();
    } catch (error) {
      console.error("Failed to update profile:", error);
    }
  };

  if (loading) {
    return (
      <div className={styles.container}>
        <Header />
        <div className={styles.loading}>Loading profile...</div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <Header />

      <main className={styles.main}>
        <div className={styles.content}>
          {user && (
            <>
              {/* Profile Header */}
              <div className={styles.profileHeader}>
                <div className={styles.avatar}>
                  {user.profile_picture ? (
                    <img src={user.profile_picture} alt={user.full_name} />
                  ) : (
                    <div className={styles.placeholder}>
                      {user.full_name
                        ?.split(" ")
                        .map((n) => n[0])
                        .join("")
                        .toUpperCase()}
                    </div>
                  )}
                </div>

                <div className={styles.headerInfo}>
                  {editing ? (
                    <form onSubmit={handleUpdate} className={styles.editForm}>
                      <input
                        type="text"
                        value={formData.fullName}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            fullName: e.target.value,
                          })
                        }
                        placeholder="Full Name"
                      />
                      <textarea
                        value={formData.bio}
                        onChange={(e) =>
                          setFormData({ ...formData, bio: e.target.value })
                        }
                        placeholder="Add a bio..."
                        rows="3"
                      />
                      <div className={styles.editActions}>
                        <button type="submit" className={styles.saveBtn}>
                          <Save size={16} /> Save Changes
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditing(false)}
                          className={styles.cancelBtn}
                        >
                          Cancel
                        </button>
                      </div>
                    </form>
                  ) : (
                    <>
                      <div className={styles.nameSection}>
                        <h1>{user.full_name}</h1>
                        {isOwnProfile && (
                          <button
                            className={styles.editBtn}
                            onClick={() => setEditing(true)}
                          >
                            <Edit2 size={16} />
                          </button>
                        )}
                      </div>
                      <p className={styles.email}>{user.email}</p>
                      {user.bio && <p className={styles.bio}>{user.bio}</p>}
                    </>
                  )}
                </div>
              </div>

              {/* Skills Sections */}
              <div className={styles.grid}>
                {/* Teaching Skills */}
                <section className={styles.section}>
                  <h2 className={styles.sectionTitle}>
                    <Lightbulb size={20} />
                    Skills I Can Teach
                  </h2>
                  <div className={styles.skillsList}>
                    {user.offering && user.offering.length > 0 ? (
                      user.offering.map((skill) => (
                        <SkillCard
                          key={skill.id}
                          skill={skill}
                          onDelete={isOwnProfile ? null : undefined}
                        />
                      ))
                    ) : (
                      <p className={styles.empty}>No skills listed yet</p>
                    )}
                  </div>
                </section>

                {/* Learning Skills */}
                <section className={styles.section}>
                  <h2 className={styles.sectionTitle}>
                    <BookOpen size={20} />
                    Skills I Want to Learn
                  </h2>
                  <div className={styles.skillsList}>
                    {user.learning && user.learning.length > 0 ? (
                      user.learning.map((skill) => (
                        <SkillCard
                          key={skill.id}
                          skill={skill}
                          onDelete={isOwnProfile ? null : undefined}
                        />
                      ))
                    ) : (
                      <p className={styles.empty}>No skills listed yet</p>
                    )}
                  </div>
                </section>
              </div>

              {/* Activity Stats */}
              <section className={styles.activitySection}>
                <h2>Activity Stats</h2>
                <div className={styles.statsGrid}>
                  <div className={styles.statCard}>
                    <div className={styles.statIcon}>
                      <Users size={24} />
                    </div>
                    <div className={styles.statContent}>
                      <div className={styles.statNumber}>
                        {user.stats?.connections ?? 0}
                      </div>
                      <div className={styles.statLabel}>Connections</div>
                    </div>
                  </div>

                  <div className={styles.statCard}>
                    <div className={styles.statIcon}>
                      <MessageSquare size={24} />
                    </div>
                    <div className={styles.statContent}>
                      <div className={styles.statNumber}>
                        {user.stats?.messages ?? 0}
                      </div>
                      <div className={styles.statLabel}>Messages</div>
                    </div>
                  </div>

                  <div className={styles.statCard}>
                    <div className={styles.statIcon}>
                      <CheckCircle size={24} />
                    </div>
                    <div className={styles.statContent}>
                      <div className={styles.statNumber}>
                        {user.stats?.exchanges ?? 0}
                      </div>
                      <div className={styles.statLabel}>Exchanges</div>
                    </div>
                  </div>
                </div>
              </section>
            </>
          )}
        </div>
      </main>
    </div>
  );
};
