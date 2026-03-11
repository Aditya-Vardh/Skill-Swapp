import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, Trash2, Users, MessageCircle, BookOpen, Bookmark } from "lucide-react";
import { userService, skillService, requestService } from "../services/api";
import { SkillCard } from "../components/SkillCard";
import { Header } from "../components/Header";
import styles from "./Dashboard.module.css";

export const Dashboard = () => {
  const navigate = useNavigate();
  const userId = localStorage.getItem("userId");
  const [user, setUser] = useState(null);
  const [skills, setSkills] = useState({ offering: [], learning: [] });
  const [pendingRequests, setPendingRequests] = useState(0);
  const [activeConnections, setActiveConnections] = useState(0);
  const [showAddSkill, setShowAddSkill] = useState(false);
  const [newSkill, setNewSkill] = useState({ name: "", type: "offering" });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!userId) {
      navigate("/login");
      return;
    }
    loadProfile();
  }, [userId]);

  const loadProfile = async () => {
    try {
      const response = await userService.getProfile(userId);
      setUser(response.data);
      setSkills({
        offering: response.data.offering || [],
        learning: response.data.learning || [],
      });

      // Fetch pending and active requests
      const sentRequests = await requestService.getSentRequests(userId);
      const receivedRequests = await requestService.getReceivedRequests(userId);

      // Count pending requests
      const sentPending = sentRequests.data.filter(
        (req) => req.status === "pending"
      ).length;
      const receivedPending = receivedRequests.data.filter(
        (req) => req.status === "pending"
      ).length;
      setPendingRequests(sentPending + receivedPending);

      // Count active (accepted) connections
      const sentAccepted = sentRequests.data.filter(
        (req) => req.status === "accepted"
      ).length;
      const receivedAccepted = receivedRequests.data.filter(
        (req) => req.status === "accepted"
      ).length;
      setActiveConnections(sentAccepted + receivedAccepted);
    } catch (error) {
      console.error("Failed to load profile:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddSkill = async (e) => {
    e.preventDefault();
    if (!newSkill.name.trim()) return;

    try {
      await skillService.addSkill(userId, newSkill.name, newSkill.type);
      setNewSkill({ name: "", type: "offering" });
      setShowAddSkill(false);
      loadProfile();
    } catch (error) {
      console.error("Failed to add skill:", error);
    }
  };

  const handleDeleteSkill = async (skillId) => {
    try {
      await skillService.deleteSkill(skillId);
      loadProfile();
    } catch (error) {
      console.error("Failed to delete skill:", error);
    }
  };

  if (loading) {
    return (
      <div className={styles.container}>
        <Header />
        <div className={styles.loading}>Loading...</div>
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
              <div className={styles.welcome}>
                <h1>Welcome back, {user.full_name}! 👋</h1>
                <p>Manage your skills and discover peers to exchange knowledge</p>
              </div>

              {/* Stats Cards */}
              <div className={styles.statsGrid}>
                <div className={styles.statCard}>
                  <div className={styles.statIcon}>
                    <Users size={24} />
                  </div>
                  <div className={styles.statContent}>
                    <div className={styles.statNumber}>{activeConnections}</div>
                    <div className={styles.statLabel}>Active Connections</div>
                  </div>
                </div>
                <div className={styles.statCard}>
                  <div className={styles.statIcon}>
                    <MessageCircle size={24} />
                  </div>
                  <div className={styles.statContent}>
                    <div className={styles.statNumber}>{pendingRequests}</div>
                    <div className={styles.statLabel}>Pending Requests</div>
                  </div>
                </div>
                <div className={styles.statCard}>
                  <div className={styles.statIcon}>
                    <BookOpen size={24} />
                  </div>
                  <div className={styles.statContent}>
                    <div className={styles.statNumber}>{skills.offering.length}</div>
                    <div className={styles.statLabel}>Skills Teaching</div>
                  </div>
                </div>
                <div className={styles.statCard}>
                  <div className={styles.statIcon}>
                    <Bookmark size={24} />
                  </div>
                  <div className={styles.statContent}>
                    <div className={styles.statNumber}>{skills.learning.length}</div>
                    <div className={styles.statLabel}>Skills Learning</div>
                  </div>
                </div>
              </div>

              <div className={styles.grid}>
                {/* Offering Skills Section */}
                <section className={styles.section}>
                  <div className={styles.sectionHeader}>
                    <h2>Skills I Can Teach</h2>
                    <button
                      className={styles.addBtn}
                      onClick={() => {
                        setNewSkill({ name: "", type: "offering" });
                        setShowAddSkill(!showAddSkill);
                      }}
                    >
                      <Plus size={18} />
                    </button>
                  </div>

                  {showAddSkill && newSkill.type === "offering" && (
                    <form onSubmit={handleAddSkill} className={styles.addForm}>
                      <input
                        type="text"
                        placeholder="Enter skill name"
                        value={newSkill.name}
                        onChange={(e) =>
                          setNewSkill({ ...newSkill, name: e.target.value })
                        }
                        autoFocus
                      />
                      <div className={styles.formActions}>
                        <button type="submit" className={styles.saveBtn}>
                          Add
                        </button>
                        <button
                          type="button"
                          className={styles.cancelBtn}
                          onClick={() => setShowAddSkill(false)}
                        >
                          Cancel
                        </button>
                      </div>
                    </form>
                  )}

                  <div className={styles.skillsList}>
                    {skills.offering.length === 0 ? (
                      <p className={styles.empty}>No skills added yet</p>
                    ) : (
                      skills.offering.map((skill) => (
                        <SkillCard
                          key={skill.id}
                          skill={skill}
                          onDelete={handleDeleteSkill}
                        />
                      ))
                    )}
                  </div>
                </section>

                {/* Learning Skills Section */}
                <section className={styles.section}>
                  <div className={styles.sectionHeader}>
                    <h2>Skills I Want to Learn</h2>
                    <button
                      className={styles.addBtn}
                      onClick={() => {
                        setNewSkill({ name: "", type: "learning" });
                        setShowAddSkill(!showAddSkill);
                      }}
                    >
                      <Plus size={18} />
                    </button>
                  </div>

                  {showAddSkill && newSkill.type === "learning" && (
                    <form onSubmit={handleAddSkill} className={styles.addForm}>
                      <input
                        type="text"
                        placeholder="Enter skill name"
                        value={newSkill.name}
                        onChange={(e) =>
                          setNewSkill({ ...newSkill, name: e.target.value })
                        }
                        autoFocus
                      />
                      <div className={styles.formActions}>
                        <button type="submit" className={styles.saveBtn}>
                          Add
                        </button>
                        <button
                          type="button"
                          className={styles.cancelBtn}
                          onClick={() => setShowAddSkill(false)}
                        >
                          Cancel
                        </button>
                      </div>
                    </form>
                  )}

                  <div className={styles.skillsList}>
                    {skills.learning.length === 0 ? (
                      <p className={styles.empty}>No skills added yet</p>
                    ) : (
                      skills.learning.map((skill) => (
                        <SkillCard
                          key={skill.id}
                          skill={skill}
                          onDelete={handleDeleteSkill}
                        />
                      ))
                    )}
                  </div>
                </section>
              </div>

              <div className={styles.cta}>
                <button
                  className={styles.primaryBtn}
                  onClick={() => navigate("/discover")}
                >
                  🔍 Discover Peers
                </button>
                <button
                  className={styles.secondaryBtn}
                  onClick={() => navigate("/requests")}
                >
                  💬 View Requests
                </button>
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  );
};
