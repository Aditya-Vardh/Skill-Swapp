# SwapSkill - Setup & Deployment Guide

## 🎯 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Supabase account (free tier available)
- Git (optional)

### Installation Steps

#### 1. **Clone/Download Project**
```bash
cd c:\Users\bvspr\OneDrive\Desktop\Swap-Skill
```

#### 2. **Setup Backend**
```bash
cd backend
npm install
```

Create `.env` file in `backend/` directory:
```
SUPABASE_URL=your_supabase_url
SUPABASE_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE=your_service_role_key
JWT_SECRET=your_jwt_secret
PORT=5000
NODE_ENV=development
```

**Get these from Supabase Dashboard:**
- Project Settings → API
- Copy "Project URL" → SUPABASE_URL
- Copy "anon public" key → SUPABASE_KEY
- Copy "service_role" key → SUPABASE_SERVICE_ROLE

#### 3. **Setup Frontend**
```bash
cd ../frontend
npm install
```

Create `.env.local` file in `frontend/` directory:
```
VITE_API_URL=http://localhost:5000/api
```

#### 4. **Setup Database**

**Important**: Run this SQL in your Supabase SQL Editor:

1. Go to Supabase Dashboard
2. Click "SQL Editor" → "New Query"
3. Copy the entire contents of `supabase_complete_setup.sql`
4. Paste into the editor
5. Click "Run"
6. Wait for completion (should see "Success" message)

The SQL file creates:
- skill_categories table (20+ categories)
- messages table (for chat)
- Updates to existing tables for new features

#### 5. **Run the Servers**

**Terminal 1 - Backend:**
```bash
cd backend
npm start
# Should show: "Server running on http://localhost:5000"
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
# Should show: "Local: http://localhost:3001/" (or another port if 3001 is busy)
```

#### 6. **Access the Application**
- Open browser: `http://localhost:3001`
- You should see the beautiful Landing page!

---

## 🛠️ Configuration Guide

### Backend Configuration

**Environment Variables** (`.env`):

| Variable | Example | Purpose |
|----------|---------|---------|
| SUPABASE_URL | https://xxxxx.supabase.co | Database URL |
| SUPABASE_KEY | eyJhbG... (anon key) | Frontend access |
| SUPABASE_SERVICE_ROLE | eyJhbG... (service role) | Backend access |
| JWT_SECRET | random_string_123 | Token encryption |
| PORT | 5000 | Server port |
| NODE_ENV | development | Environment |

### Frontend Configuration

**Environment Variables** (`.env.local`):

| Variable | Example | Purpose |
|----------|---------|---------|
| VITE_API_URL | http://localhost:5000/api | Backend API URL |

---

## 📊 Database Setup Details

### What the SQL Script Creates:

1. **skill_categories** - Contains 20+ predefined skill categories with emojis
2. **messages** - Stores chat messages between users
3. **Updated profiles** - Added email visibility flags
4. **Updated skills** - Added category relationships
5. **Updated connection_requests** - Added email storage fields
6. **RLS Policies** - Security policies for each table
7. **Performance Indexes** - Database optimization

### Categories Included:
- Frontend Development (💻)
- Backend Development (🖥️)
- Full Stack (🌐)
- UI/UX Design (🎨)
- Mobile Development (📱)
- Database (🗄️)
- DevOps (⚙️)
- Cybersecurity (🔒)
- Data Science (📊)
- AI/ML (🤖)
- Programming Languages (📚)
- Competitive Programming (🏆)
- Game Development (🎮)
- Video Editing (🎬)
- Graphic Design (🖼️)
- Digital Marketing (📢)
- Content Creation (✍️)
- Music & Audio (🎵)
- Photography (📷)
- Soft Skills (🤝)
- Other Fun Skills (🎲)

---

## 🚀 Deployment Guide

### Deploy to Vercel (Frontend)

1. **Install Vercel CLI:**
   ```bash
   npm i -g vercel
   ```

2. **Deploy:**
   ```bash
   cd frontend
   vercel
   ```

3. **Configure Environment:**
   - Add `VITE_API_URL` with your backend URL
   - Example: `https://your-backend.railway.app/api`

### Deploy to Railway (Backend)

1. **Create Railway Account** (railway.app)

2. **Connect Repository:**
   - Link your GitHub repo
   - Select `/backend` directory

3. **Set Environment Variables:**
   - Add all `.env` variables in Railway dashboard
   - Make sure JWT_SECRET is secure and random

4. **Deploy:**
   - Railway auto-deploys on push to main branch

### Production Checklist

- [ ] JWT_SECRET is strong (use 32+ character random string)
- [ ] SUPABASE_SERVICE_ROLE is stored securely
- [ ] CORS is configured for your frontend URL
- [ ] Database backups are enabled
- [ ] SSL/HTTPS is enabled
- [ ] Email notifications are configured
- [ ] Error logging is enabled
- [ ] Rate limiting is set up

---

## 🧪 Testing the Features

### 1. Test Landing Page
1. Go to http://localhost:3001
2. Verify:
   - Company logo and navigation visible
   - Hero section with animation
   - Features showcase displays
   - "How it Works" section shows 4 steps
   - Call-to-action buttons functional
   - Responsive on mobile (F12 → Toggle device toolbar)

### 2. Test Registration
1. Click "Sign Up Now"
2. Fill in: Email, Password, Full Name
3. Should show success message
4. Check email in Supabase: SQL Editor → SELECT * FROM auth.users

### 3. Test Duplicate Prevention
1. Log in
2. Go to Dashboard
3. Add a skill (e.g., "JavaScript")
4. Try to add same skill again
5. Should show error: "You already have JavaScript in your teaching skills"

### 4. Test Categories
1. Go to Discover page
2. Click "Filter by Category" dropdown
3. Select "Frontend Development"
4. Should only show users with frontend skills
5. Toggle "Sort Alphabetically"
6. Should sort users A-Z by name

### 5. Test Email Privacy
1. Send a connection request
2. Go to Requests → Sent tab
3. Request still pending → Email NOT visible ✅
4. Go back to Discover, find user
5. User's email NOT visible ✅

### 6. Test Email After Acceptance
1. Receive a connection request
2. In Requests → Received tab
3. Click "Accept"
4. Check Requests page again
5. Now email IS visible ✅

### 7. Test Chat
1. With accepted request, click "Chat" button
2. Should open message interface
3. Type a message
4. Click send button
5. Scroll should show your message
6. Open another browser/window as recipient
7. Should see message (polls every 2 seconds)
8. Send reply
9. Both users should see conversation

### 8. Test UI Responsiveness
1. Open DevTools (F12)
2. Toggle device toolbar
3. Test on: iPhone 12, iPad, and desktop
4. All elements should adapt properly
5. No horizontal scroll on mobile
6. Buttons should be touch-friendly

---

## 🐛 Troubleshooting

### Issue: "Port 3000/5000 already in use"
**Solution:**
```bash
# Kill process on port
# Windows:
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux:
lsof -ti:5000 | xargs kill -9
```

### Issue: "Cannot connect to Supabase"
**Solution:**
- Check SUPABASE_URL is correct (don't include path)
- Verify SUPABASE_KEY is the "anon" key, not service role
- Check VPN/firewall isn't blocking Supabase

### Issue: "Emails not showing after acceptance"
**Solution:**
1. Make sure to run SQL script completely
2. Check connection_requests table has from_user_email & to_user_email columns
3. Refresh page after accepting request

### Issue: "Chat messages not sending"
**Solution:**
1. Verify messages table exists in Supabase
2. Check browser console for API errors
3. Ensure both users have accepted the request
4. Clear localStorage and try again: `localStorage.clear()`

### Issue: "Images not loading on cards"
**Solution:**
- This is normal if no profile pictures uploaded
- System uses initials in avatar placeholder
- Upload a profile picture in Profile page

---

## 📈 Performance Tips

### Frontend Optimization
- Images are lazy-loaded (only load when visible)
- CSS modules prevent style conflicts
- Vite provides fast HMR (Hot Module Replacement)
- Consider adding image compression in production

### Backend Optimization
- Database queries use indexes
- RLS policies are optimized
- Connection pooling is enabled
- Consider caching frequently accessed data

### Database Optimization
- Indexes created on: user_id, status, created_at
- RLS policies prevent unnecessary queries
- Consider archiving old messages over 6 months

---

## 📚 Project Structure

```
Swap-Skill/
├── frontend/
│   ├── src/
│   │   ├── pages/          # Page components
│   │   ├── components/     # Reusable components
│   │   ├── services/       # API calls
│   │   ├── styles/         # Global styles
│   │   └── App.jsx        # Main router
│   ├── .env.local         # Frontend config
│   └── package.json
├── backend/
│   ├── src/
│   │   ├── routes/         # API endpoints
│   │   ├── controllers/    # Business logic
│   │   ├── middleware/     # Auth, etc.
│   │   ├── config/         # Database config
│   │   └── server.js       # Main app
│   ├── .env               # Backend config
│   └── package.json
└── supabase_complete_setup.sql  # Database schema
```

---

## 🔐 Security Checklist

- ✅ Passwords hashed with bcrypt
- ✅ JWT tokens for authentication
- ✅ RLS policies on database tables
- ✅ HTTPS in production
- ✅ Input validation on backend
- ✅ CORS configured for frontend
- ✅ Environment variables not in git
- ✅ Service role key kept secure (backend only)

---

## 📞 Support

For issues or questions:
1. Check the Troubleshooting section above
2. Review browser console (F12)
3. Check server terminal for errors
4. Review Supabase logs in dashboard
5. Check API responses in Network tab (F12 → Network)

---

## 🎉 You're All Set!

The SwapSkill platform is fully configured and ready to use. Enjoy connecting students to share skills!

**Happy Skill Swapping!** 🚀
