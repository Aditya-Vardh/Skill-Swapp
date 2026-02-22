# SwapSkill - Quick Reference Guide

## 🚀 Quick Start (30 seconds)

### Start Both Servers
```bash
# Terminal 1 - Backend
cd Swap-Skill/backend
npm start

# Terminal 2 - Frontend  
cd Swap-Skill/frontend
npm run dev
```

### Access Application
- Frontend: http://localhost:3001 (or 3000)
- Backend API: http://localhost:5000/api
- Database: Supabase dashboard

---

## 🎯 User Journey

### 1. Landing Page
- Unauthenticated users see landing page
- Click "Sign Up Now" or "Get Started"
- Shows features and how it works

### 2. Register
- Email, Password, Full Name
- Creates account in Supabase Auth
- Creates profile in profiles table

### 3. Dashboard
- Add skills you can teach
- Add skills you want to learn
- Manage your portfolio

### 4. Discover
- Browse other users
- Filter by category
- Sort alphabetically
- View skills they offer/want
- **Email is hidden at this stage**

### 5. Send Request
- Click "Connect" on a user
- Select skill to offer
- Select skill to learn
- Send request
- **Your email not shared yet**

### 6. Receive & Accept
- Get notified of requests
- Review in Requests page
- Click "Accept"
- **Now email is visible** ✉️

### 7. Chat
- Click "Chat" button on accepted request
- Send/receive messages
- Auto-scrolls and refreshes every 2 seconds

---

## 📱 Key Pages & URLs

| Page | URL | Purpose |
|------|-----|---------|
| Landing | `/landing` | Home page (before login) |
| Login | `/login` | User authentication |
| Register | `/register` | New account signup |
| Dashboard | `/dashboard` | Manage your skills |
| Discover | `/discover` | Find users, filter by category |
| Requests | `/requests` | View/manage connection requests |
| Messages | `/messages/:requestId` | Chat with matched user |
| Profile | `/profile` | View own profile |
| Profile | `/profile/:userId` | View other user's profile |

---

## 🎨 UI Quick Features

### Color Scheme
- **Dark Background**: #0f0f0f
- **Accent Green**: #1f8c03
- **Text**: White (#ffffff)

### Interactive Elements
- **"Connect" Button**: Gradient green, sends request
- **"Chat" Button**: Green gradient, opens chat (only when accepted)
- **"Accept" Button**: Green, approves request
- **"Reject" Button**: Red, declines request
- **"Filter" Dropdown**: Category selection

### Responsive Breakpoints
- Desktop: Full layout
- Tablet (480-768px): Optimized columns
- Mobile (<480px): Single column

---

## 📋 Skill Categories (20+)

```
💻 Frontend Development      🎨 UI/UX Design
🖥️ Backend Development       📱 Mobile Development
🌐 Full Stack               🗄️ Database
⚙️ DevOps                   🔒 Cybersecurity
📊 Data Science             🤖 AI/ML
📚 Programming Languages    🏆 Competitive Programming
🎮 Game Development         🎬 Video Editing
🖼️ Graphic Design           📢 Digital Marketing
✍️ Content Creation         🎵 Music & Audio
📷 Photography              🤝 Soft Skills
🎲 Other Fun Skills
```

---

## 🔗 API Quick Reference

### Authentication
```
POST   /auth/register        → Create account
POST   /auth/login           → Login
POST   /auth/logout          → Logout
```

### Users
```
GET    /users                → All users
GET    /users/profile/:id    → Get profile
PUT    /users/profile/:id    → Update profile
GET    /users/search?skill=X → Search by skill
```

### Skills
```
POST   /skills               → Add skill
DELETE /skills/:id           → Remove skill
GET    /skills/user/:userId  → Get user's skills
GET    /skills/categories/all → All categories
```

### Requests
```
POST   /requests/send                    → Send request
GET    /requests/:id                     → Get request
PUT    /requests/:id/accept              → Accept (emails populated!)
PUT    /requests/:id/reject              → Reject
GET    /requests/sent/:userId            → View sent
GET    /requests/received/:userId        → View received
```

### Messages
```
POST   /messages/send              → Send message
GET    /messages/request/:reqId    → Get conversation
PUT    /messages/:msgId/read       → Mark as read
```

---

## 🗄️ Database Tables Quick View

### profiles
```
id, email, full_name, bio, profile_picture, 
email_visible, last_seen, created_at
```

### skills
```
id, user_id, name, type (offering/learning), 
category_id, created_at
```

### connection_requests
```
id, from_user_id, to_user_id, offer_skill, want_skill,
from_user_email, to_user_email, status (pending/accepted/rejected),
created_at, updated_at
```

### messages
```
id, connection_request_id, sender_id, message_text,
is_read, created_at, updated_at
```

### skill_categories
```
id, name, emoji, description, display_order, created_at
```

---

## 🧪 Testing Scenarios

### Scenario 1: Full Flow
1. Register user A & user B
2. User A: Add skill "JavaScript" (offering)
3. User B: Add skill "Python" (offering)
4. User A: Add "Python" (learning)
5. User B: Add "JavaScript" (learning)
6. User A: Find User B in Discover → don't see email
7. User A: Click Connect → send request
8. User B: Receive request → still no email visible
9. User B: Click Accept → now User B's email visible to User A
10. User A: Click Chat → send message
11. User B: Receive message

### Scenario 2: Duplicate Prevention
1. Add skill "React"
2. Try to add "React" again
3. Get error: "You already have React in your teaching skills"
4. Try to add "REACT" (different case)
5. Also blocked (case-insensitive)

### Scenario 3: Category Filtering
1. Go to Discover
2. Filter by "Frontend Development"
3. Only see users with frontend skills
4. Toggle "Sort Alphabetically"
5. Users listed A-Z by name

---

## ⚙️ Environment Variables

### Backend (.env)
```
SUPABASE_URL=https://xxxxx.supabase.co
SUPABASE_KEY=eyJhbGc...  (anon)
SUPABASE_SERVICE_ROLE=eyJhbGc...
JWT_SECRET=random_secure_string_here
PORT=5000
NODE_ENV=development
```

### Frontend (.env.local)
```
VITE_API_URL=http://localhost:5000/api
```

---

## 🐛 Common Issues & Fixes

| Issue | Fix |
|-------|-----|
| "Port already in use" | Kill process or use different port |
| "Cannot connect to Supabase" | Check URL and keys |
| "Email not showing" | Run SQL script, refresh page |
| "Chat not working" | Verify request is accepted |
| "Messages stuck" | Clear localStorage, refresh |
| "Duplicate error" | Use different skill name |

---

## 📞 Debug Tips

### Check API Requests
1. Open DevTools (F12)
2. Go to Network tab
3. Perform an action (add skill, send request, etc.)
4. See full request/response

### Check Console
1. F12 → Console
2. Look for red errors or yellow warnings
3. "API Request" logs show endpoints being called

### Check Database
1. Open Supabase dashboard
2. Click "SQL Editor"
3. Run queries to check data:
   ```sql
   SELECT * FROM profiles;
   SELECT * FROM skills;
   SELECT * FROM connection_requests;
   SELECT * FROM messages;
   ```

### Check Server Logs
1. Look at terminal running backend
2. See request logs with timestamps
3. Check for error messages

---

## 🎯 Popular User Flows

### Find Someone to Teach
1. Go to Discover
2. Filter by skill category you want to learn
3. Sort alphabetically
4. Find someone offering that skill
5. Check what they want to learn
6. If you can teach it → Connect

### Get Help with Skill
1. Go to Dashboard
2. Add skill you want to learn
3. Go to Discover
4. Search for people offering that skill
5. Check their profile
6. Send connection request

### View Your Matches
1. Go to Requests page
2. Check Received tab for incoming requests
3. Check Sent tab for your requests
4. Accept to exchange contact info
5. Start chatting!

---

## 🔐 Security Reminder

**Never share:**
- `.env` files
- JWT secrets in code
- Service role key publicly
- Passwords in localStorage

**Always use:**
- HTTPS in production
- Strong passwords
- Environment variables
- CORS restrictions

---

## 📊 File Structure Quick Map

```
Frontend Files:
/src/pages/              - Page components
/src/components/         - Reusable components
/src/services/api.js     - API calls
/src/styles/globals.css  - Global styles

Backend Files:
/src/routes/             - API endpoint definitions
/src/controllers/        - Business logic
/src/middleware/auth.js  - Authentication
/src/config/supabase.js  - Database config
/src/server.js           - Main server file
```

---

## 🎓 Learning Resources

- **React Router**: https://reactrouter.com/
- **Axios**: https://axios-http.com/
- **Supabase**: https://supabase.com/docs
- **Express.js**: https://expressjs.com/
- **PostgreSQL**: https://www.postgresql.org/docs/

---

## ✨ Pro Tips

1. **Profile Pictures**: Upload in Profile page for better visibility
2. **Detailed Bio**: More info → more matches
3. **Specific Skills**: More detailed skills → better matches
4. **Quick Chat**: Check chat frequently for fast responses
5. **Reviews**: Rate your exchange partner (future feature)

---

## 🎉 You're Ready!

You now have a complete understanding of SwapSkill. Start:
1. Register an account
2. Add your skills
3. Discover other users
4. Send requests
5. Start learning!

**Happy skill swapping!** 🚀

---

Last Updated: 2024
SwapSkill v1.0 - Complete Edition
