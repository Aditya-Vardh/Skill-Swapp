import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

console.log("🔧 API Configuration:", {
  VITE_API_URL: import.meta.env.VITE_API_URL,
  Fallback: "http://localhost:5000/api",
  Final_API_URL: API_URL,
});

export const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Add auth token to requests
apiClient.interceptors.request.use((config) => {
  console.log(`📤 API Request: ${config.method?.toUpperCase()} ${config.baseURL}${config.url}`);
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Log responses
apiClient.interceptors.response.use(
  (response) => {
    console.log(`✓ API Response: ${response.status} ${response.config.url}`);
    return response;
  },
  (error) => {
    console.error(
      `🔴 API Error: ${error.response?.status || "No status"} ${error.config?.url}`,
      error.response?.data
    );
    return Promise.reject(error);
  }
);

// Auth Services
export const authService = {
  register: (email, password, fullName) =>
    apiClient.post("/auth/register", { email, password, fullName }),
  login: (email, password) =>
    apiClient.post("/auth/login", { email, password }),
  logout: () => apiClient.post("/auth/logout"),
};

// User Services
export const userService = {
  getProfile: (id) => apiClient.get(`/users/profile/${id}`),
  updateProfile: (id, data) =>
    apiClient.put(`/users/profile/${id}`, data),
  searchBySkill: (skill, type) =>
    apiClient.get("/users/search", { params: { skill, type } }),
  getAllUsers: (page = 1, limit = 10) =>
    apiClient.get("/users", { params: { page, limit } }),
};

// Skill Services
export const skillService = {
  addSkill: (userId, name, type) =>
    apiClient.post("/skills", { user_id: userId, name, type }),
  deleteSkill: (id) => apiClient.delete(`/skills/${id}`),
  getUserSkills: (userId) => apiClient.get(`/skills/user/${userId}`),
  getAllCategories: () => apiClient.get("/skills/categories/all"),
};

// Request Services
export const requestService = {
  sendRequest: (fromUserId, toUserId, offerSkill, wantSkill) =>
    apiClient.post("/requests/send", {
      from_user_id: fromUserId,
      to_user_id: toUserId,
      offer_skill: offerSkill,
      want_skill: wantSkill,
    }),
  acceptRequest: (id) => apiClient.put(`/requests/${id}/accept`),
  rejectRequest: (id) => apiClient.put(`/requests/${id}/reject`),
  getSentRequests: (userId) =>
    apiClient.get(`/requests/sent/${userId}`),
  getReceivedRequests: (userId) =>
    apiClient.get(`/requests/received/${userId}`),
};
