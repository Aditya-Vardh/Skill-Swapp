import { useState, useEffect } from "react";
import { Search, Filter } from "lucide-react";
import { userService, skillService, requestService } from "../services/api";
import { UserCard } from "../components/UserCard";
import { Header } from "../components/Header";
import { useNotification } from "../components/Notification";
import styles from "./Discover.module.css";

export const Discover = () => {
  const userId = localStorage.getItem("userId");
  const { notify } = useNotification();
  const [users, setUsers] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const [searchSkill, setSearchSkill] = useState("");
  const [loading, setLoading] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [requestData, setRequestData] = useState({
    offerSkill: "",
    wantSkill: "",
  });
  const [showModal, setShowModal] = useState(false);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [sortAlphabetical, setSortAlphabetical] = useState(false);

  useEffect(() => {
    loadCategories();
    loadCurrentUser();
    loadUsers();
  }, []);

  const loadCategories = async () => {
    try {
      const response = await skillService.getAllCategories();
      setCategories(response.data);
    } catch (error) {
      console.error("Failed to load categories:", error);
    }
  };

  const loadCurrentUser = async () => {
    try {
      const response = await userService.getProfile(userId);
      setCurrentUser(response.data);
    } catch (error) {
      console.error("Failed to load current user:", error);
    }
  };

  const loadUsers = async () => {
    setLoading(true);
    try {
      const response = await userService.getAllUsers();
      let filtered = response.data.filter((u) => u.id !== userId);
      
      if (selectedCategory) {
        filtered = filtered.filter((u) => {
          const hasCategory = u.offering?.some(s => s.category_id === parseInt(selectedCategory)) ||
                            u.learning?.some(s => s.category_id === parseInt(selectedCategory));
          return hasCategory;
        });
      }

      if (sortAlphabetical) {
        filtered.sort((a, b) => a.full_name.localeCompare(b.full_name));
      }

      setUsers(filtered);
    } catch (error) {
      console.error("Failed to load users:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchSkill.trim()) {
      loadUsers();
      return;
    }

    setLoading(true);
    try {
      const response = await userService.searchBySkill(searchSkill);
      setUsers(response.data.filter((u) => u.id !== userId));
    } catch (error) {
      console.error("Failed to search users:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleConnect = (user) => {
    setSelectedUser(user);
    setShowModal(true);
  };

  const handleSendRequest = async (e) => {
    e.preventDefault();
    if (!requestData.offerSkill || !requestData.wantSkill) {
      notify("Please select both skills", "error");
      return;
    }

    try {
      await requestService.sendRequest(
        userId,
        selectedUser.id,
        requestData.offerSkill,
        requestData.wantSkill
      );
      notify("Request sent successfully!", "success");
      setShowModal(false);
      setRequestData({ offerSkill: "", wantSkill: "" });
    } catch (error) {
      console.error("Failed to send request:", error);
      notify("Failed to send request", "error");
    }
  };

  return (
    <div className={styles.container}>
      <Header />

      <main className={styles.main}>
        <div className={styles.content}>
          <div className={styles.header}>
            <h1>Discover Peers</h1>
            <p>Find students with complementary skills</p>
          </div>

          <form onSubmit={handleSearch} className={styles.searchForm}>
            <div className={styles.inputGroup}>
              <Search size={20} />
              <input
                type="text"
                placeholder="Search by skill name..."
                value={searchSkill}
                onChange={(e) => setSearchSkill(e.target.value)}
              />
            </div>
            <button type="submit" className={styles.searchBtn}>
              Search
            </button>
            <button
              type="button"
              className={styles.clearBtn}
              onClick={() => {
                setSearchSkill("");
                loadUsers();
              }}
            >
              Clear
            </button>
          </form>

          {/* Filters */}
          <div className={styles.filters}>
            <div className={styles.filterGroup}>
              <label htmlFor="category">
                <Filter size={18} /> Filter by Category:
              </label>
              <select
                id="category"
                value={selectedCategory}
                onChange={(e) => {
                  setSelectedCategory(e.target.value);
                  loadUsers();
                }}
                className={styles.filterSelect}
              >
                <option value="">All Categories</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.emoji} {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <div className={styles.filterGroup}>
              <label>
                <input
                  type="checkbox"
                  checked={sortAlphabetical}
                  onChange={(e) => {
                    setSortAlphabetical(e.target.checked);
                    loadUsers();
                  }}
                />
                Sort Alphabetically
              </label>
            </div>
          </div>

          {loading ? (
            <div className={styles.loading}>Loading users...</div>
          ) : users.length === 0 ? (
            <div className={styles.empty}>
              <p>No users found. Try a different search!</p>
            </div>
          ) : (
            <div className={styles.grid}>
              {users.map((user) => (
                <UserCard
                  key={user.id}
                  user={user}
                  onConnect={handleConnect}
                  showEmail={false}
                />
              ))}
            </div>
          )}
        </div>
      </main>

      {/* Connection Modal */}
      {showModal && selectedUser && currentUser && (
        <div className={styles.modalOverlay} onClick={() => setShowModal(false)}>
          <div
            className={styles.modal}
            onClick={(e) => e.stopPropagation()}
          >
            <h2>Connect with {selectedUser.full_name}</h2>
            <p>Set up a skill exchange</p>

            <form onSubmit={handleSendRequest}>
              <div className={styles.formGroup}>
                <label>Skill I can offer:</label>
                <select
                  value={requestData.offerSkill}
                  onChange={(e) =>
                    setRequestData({
                      ...requestData,
                      offerSkill: e.target.value,
                    })
                  }
                  required
                >
                  <option value="">Select a skill...</option>
                  {currentUser.offering?.map((skill) => (
                    <option key={skill.id} value={skill.name}>
                      {skill.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className={styles.formGroup}>
                <label>Skill I want to learn:</label>
                <select
                  value={requestData.wantSkill}
                  onChange={(e) =>
                    setRequestData({
                      ...requestData,
                      wantSkill: e.target.value,
                    })
                  }
                  required
                >
                  <option value="">Select a skill...</option>
                  {selectedUser.offering?.map((skill) => (
                    <option key={skill.id} value={skill.name}>
                      {skill.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className={styles.modalActions}>
                <button type="submit" className={styles.submitBtn}>
                  Send Request
                </button>
                <button
                  type="button"
                  className={styles.cancelBtn}
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
