# 🎓 Skill Swap Platform

A modern peer-to-peer skill exchange platform that enables students to discover, connect, and collaborate with peers to teach and learn new skills.

## 🌟 Features

### Core Features
- **User Authentication**: Secure registration and login with Supabase Auth
- **Profile Management**: Create and customize your profile with bio and profile picture
- **Skill Management**: Add skills you can teach and skills you want to learn
- **User Discovery**: Browse and search for peers by skills
- **Smart Matching**: Connect with users who complement your learning goals
- **Connection Requests**: Send and manage skill exchange requests
- **Request Status Tracking**: Monitor pending, accepted, and rejected requests

### Technical Highlights
- **Modern UI**: Clean, dark-themed interface with gradient accents
- **Responsive Design**: Fully optimized for mobile, tablet, and desktop
- **Real-time Updates**: Fast, responsive interactions
- **Persistent Storage**: All data securely stored in Supabase
- **Type-safe Backend**: Express.js with proper error handling
- **Professional Architecture**: Modular, scalable codebase

## 🛠️ Tech Stack

### Frontend
- **React.js** - UI library
- **React Router** - Client-side routing
- **Vite** - Fast build tool and dev server
- **Supabase JS Client** - Database and auth integration
- **Axios** - HTTP client for API requests
- **Lucide React** - Icon library
- **CSS Modules** - Scoped styling with dark theme

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web server framework
- **Supabase** - Database and authentication
- **JWT** - Token-based authentication
- **Bcrypt** - Password hashing
- **CORS** - Cross-origin resource sharing

### Infrastructure
- **Supabase** - PostgreSQL database + Auth + Real-time updates
- **Vercel** - Frontend deployment (recommended)
- **Railway** - Backend deployment (recommended)

## 📋 Prerequisites

Before you start, ensure you have:
- Node.js (v16 or higher)
- npm or yarn package manager
- A Supabase account (free tier available)
- Git for version control

## 🚀 Quick Start

### 1. Clone & Setup Repository

```bash
git clone <repository-url>
cd Swap-Skill
```

### 2. Supabase Setup

#### Create a Supabase Project
1. Go to [supabase.com](https://supabase.com) and create a new project
2. Note your project URL and API keys

#### Run SQL Schema
1. In Supabase dashboard, go to SQL Editor
2. Copy the entire content from `supabase_schema.sql`
3. Paste and execute the SQL

This creates:
- `profiles` table - User profiles
- `skills` table - Skills (teaching/learning)
- `connection_requests` table - Skill exchange requests
- Proper indexes for performance

### 3. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create .env file with your Supabase credentials
# Copy content from .env template and fill in your actual values
```

#### Environment Variables (backend/.env)
```
PORT=5000
SUPABASE_URL=your_supabase_url_here
SUPABASE_ANON_KEY=your_supabase_anon_key_here
SUPABASE_SERVICE_KEY=your_supabase_service_key_here
JWT_SECRET=your_jwt_secret_here
NODE_ENV=development
```

#### Get Supabase Credentials
1. In Supabase dashboard, go to Settings > API
2. Copy:
   - Project URL → `SUPABASE_URL`
   - Anon Key → `SUPABASE_ANON_KEY`
   - Service Role Key → `SUPABASE_SERVICE_KEY`
3. Create a strong JWT_SECRET (minimum 32 characters)

#### Start Backend
```bash
# Development with auto-reload
npm run dev

# Production
npm start
```

Server will run on `http://localhost:5000`

### 4. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Create .env.local file
```

#### Environment Variables (frontend/.env.local)
```
VITE_API_URL=http://localhost:5000/api
VITE_SUPABASE_URL=your_supabase_url_here
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key_here
```

#### Start Frontend
```bash
# Development server with hot reload
npm run dev
```

Frontend will open at `http://localhost:3000`

## 📖 User Guide

### Registration & Login
1. Visit the application and click "Sign Up"
2. Enter email, full name, and password
3. After registration, you're automatically logged in
4. Or login with existing credentials

### Building Your Profile
1. Go to **Dashboard**
2. Add skills you can teach under "Skills I Can Teach"
3. Add skills you want to learn under "Skills I Want to Learn"
4. Visit **Profile** to add a bio and profile picture

### Finding Peers
1. Navigate to **Discover** page
2. Browse all users or search by skill name
3. Click on a user card to see their details
4. Click **Connect** to initiate a skill exchange

### Managing Requests
1. Go to **Requests** page
2. View "Received" tab for incoming requests
3. View "Sent" tab for your outgoing requests
4. Accept or reject received requests
5. Track status: Pending → Accepted/Rejected

## 🏗️ Project Structure

```
Swap-Skill/
├── frontend/                 # React frontend
│   ├── src/
│   │   ├── components/      # React components
│   │   │   ├── Auth.jsx     # Login & Register
│   │   │   ├── Header.jsx   # Navigation header
│   │   │   ├── UserCard.jsx # User profile card
│   │   │   └── SkillCard.jsx # Skill display card
│   │   ├── pages/           # Page components
│   │   │   ├── Dashboard.jsx    # User dashboard
│   │   │   ├── Discover.jsx     # User discovery
│   │   │   ├── Requests.jsx     # Request management
│   │   │   └── Profile.jsx      # User profile
│   │   ├── services/        # API integration
│   │   │   └── api.js       # Axios client & endpoints
│   │   ├── styles/          # Global styles
│   │   │   └── globals.css  # Dark theme, variables
│   │   ├── App.jsx          # Main app component
│   │   └── main.jsx         # React entry point
│   ├── index.html           # HTML template
│   ├── vite.config.js       # Vite configuration
│   └── package.json         # Dependencies
│
├── backend/                 # Express backend
│   ├── src/
│   │   ├── routes/          # API route handlers
│   │   │   ├── auth.js      # Authentication routes
│   │   │   ├── users.js     # User routes
│   │   │   ├── skills.js    # Skill routes
│   │   │   └── requests.js  # Request routes
│   │   ├── controllers/     # Business logic
│   │   │   ├── authController.js
│   │   │   ├── userController.js
│   │   │   ├── skillController.js
│   │   │   └── requestController.js
│   │   ├── middleware/      # Express middleware
│   │   │   └── auth.js      # JWT authentication
│   │   ├── config/          # Configuration files
│   │   │   └── supabase.js  # Supabase client
│   │   └── server.js        # Express app entry
│   ├── package.json         # Dependencies
│   └── .env                 # Environment variables
│
├── supabase_schema.sql      # Database schema
├── .gitignore               # Git ignore rules
└── README.md                # This file
```

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - Create new account
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout

### Users
- `GET /api/users` - Get all users (paginated)
- `GET /api/users/profile/:id` - Get user profile
- `GET /api/users/search` - Search users by skill (query params: `skill`, `type`)
- `PUT /api/users/profile/:id` - Update profile (protected)

### Skills
- `POST /api/skills` - Add skill (protected)
- `DELETE /api/skills/:id` - Delete skill (protected)
- `GET /api/skills/user/:userId` - Get user skills

### Connection Requests
- `POST /api/requests/send` - Send connection request (protected)
- `PUT /api/requests/:id/accept` - Accept request (protected)
- `PUT /api/requests/:id/reject` - Reject request (protected)
- `GET /api/requests/sent/:userId` - Get sent requests
- `GET /api/requests/received/:userId` - Get received requests

## 🎨 Design Features

### Color Scheme
- **Primary Background**: `#0f0f0f` (Deep black)
- **Secondary Background**: `#1a1a1a` (Dark gray)
- **Accent Gradient**: `#185209` → `#1f8c03` (Green gradient)
- **Text Primary**: `#ffffff` (White)
- **Text Secondary**: `#a0a0a0` (Light gray)

### UI Components
- Modern gradient buttons with hover effects
- Smooth transitions and animations
- Card-based layout for user profiles
- Dark theme with high contrast for accessibility
- Responsive grid layouts
- Mobile-first design approach

## 📱 Responsive Breakpoints

- **Desktop**: 1200px+ (full features)
- **Tablet**: 768px - 1199px (adjusted layouts)
- **Mobile**: <768px (optimized single column)

## 🚀 Deployment

### Frontend (Vercel)
1. Push code to GitHub
2. Connect repository to Vercel
3. Set environment variables in Vercel dashboard
4. Deploy with one click

### Backend (Railway)
1. Connect GitHub repository to Railway
2. Set environment variables in Railway dashboard
3. Deploy automatically on git push
4. Railway provides automatic SSL certificates

## 🔒 Security Features

- JWT-based authentication
- Password hashing with bcrypt
- CORS protection
- Protected API routes
- Secure Supabase connections
- Environment variable separation

## 📝 Common Tasks

### Add a New Skill
```javascript
await skillService.addSkill(userId, "Python", "offering");
```

### Search Users by Skill
```javascript
await userService.searchBySkill("Python", "offering");
```

### Send Connection Request
```javascript
await requestService.sendRequest(fromUserId, toUserId, "Python", "UI Design");
```

## 🐛 Troubleshooting

### Backend Not Running
```bash
# Check if port 5000 is in use
lsof -i :5000

# Kill the process using the port
kill -9 <PID>
```

### Supabase Connection Issues
- Verify credentials in .env file
- Check Supabase project is active
- Ensure SQL schema is properly created

### Frontend API Errors
- Verify VITE_API_URL matches backend URL
- Check browser console for detailed errors
- Ensure backend is running before frontend

### Login Not Working
- Verify email exists in database
- Check password is correct
- Ensure Supabase Auth is enabled

## 📈 Performance Tips

- Use pagination for loading users (10 per page)
- Implement skill caching on frontend
- Optimize images before uploading
- Use CDN for static assets in production

## 🤝 Contributing

To contribute to this project:
1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Submit a pull request

## 📄 License

This project is open source and available under the MIT License.

## 📞 Support

For issues, questions, or suggestions:
1. Check this README first
2. Review the code comments
3. Open an issue on GitHub
4. Contact the development team

## 🎯 Future Enhancements

- Video call integration for remote sessions
- Skill ratings and reviews
- Calendar scheduling system
- Notification system
- Messaging/chat feature
- Payment integration for premium features
- Social media login
- Group learning sessions
- Skill badges and achievements
- Analytics dashboard

---

**Happy Learning! 🚀📚**
