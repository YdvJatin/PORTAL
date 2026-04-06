# ProNexus Job Portal v2.0

> A modern, full-stack job management platform with TypeScript, Docker, Admin Dashboard, and professional DevOps practices.

![Status](https://img.shields.io/badge/status-production%20ready-brightgreen)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue)
![Node](https://img.shields.io/badge/Node-20-green)
![React](https://img.shields.io/badge/React-18-61DAFB?logo=react)
![Docker](https://img.shields.io/badge/Docker-supported-2496ED?logo=docker)

## 🎯 Overview

ProNexus is a full-stack MERN application where:
- **Candidates** can search jobs, apply, and manage profiles
- **Employers** can post jobs, review applicants, and manage postings
- **Admins** can monitor platform activity, manage users, and view statistics

Built with **TypeScript**, **Docker**, **Security Best Practices**, and **Professional DevOps**.

## ✨ Key Features

### Core Functionality
- 🔐 JWT-based authentication with role-based access (Candidate/Employer/Admin)
- 💼 Job posting and browsing with advanced filtering
- 📝 Job applications with status tracking
- 👤 User profiles with resume uploads and skill management
- 📊 Statistics and analytics dashboard

### Admin Features
- 👥 User management (block/unblock, delete with cascades)
- 💻 Job moderation and deletion
- 📊 Platform analytics and statistics
- 📋 Application tracking

### Developer Features
- ✅ **Full TypeScript** - Backend and Frontend
- 🔒 **Security** - Helmet.js, Rate Limiting (100 req/15min), Input Validation
- 📝 **Logging** - Winston logger with file rotation
- 📚 **API Docs** - Swagger/OpenAPI 3.0 interactive documentation
- 🐳 **Docker** - Multi-stage builds, docker-compose orchestration
- 🌓 **Dark Mode** - Light/dark theme with Tailwind CSS
- 📱 **Responsive** - Mobile-first design

## 🏗️ Architecture

```
┌─────────────────────────────────────────────┐
│         Frontend (React + TypeScript)        │
│  - Admin Dashboard | Job Listings           │
│  - User Profiles | Dark Mode                │
└──────────────────┬──────────────────────────┘
                   │ HTTP/REST
                   ▼
┌─────────────────────────────────────────────┐
│      Backend (Node.js + Express + TS)       │
│  - Auth Routes | Job Routes | API Docs      │
│  - Admin Routes | Health Checks             │
│  - Winston Logging | Rate Limiting          │
└──────────────────┬──────────────────────────┘
                   │ MongoDB
                   ▼
        ┌──────────────────────┐
        │      MongoDB         │
        │   (27017)            │
        └──────────────────────┘
```

## 💻 Tech Stack

### Backend
- **Node.js 20** + **TypeScript 5.x**
- **Express.js** - Web framework
- **MongoDB** + **Mongoose** - Database & ODM
- **JWT** + **bcryptjs** - Authentication & hashing
- **Helmet.js** - Security headers
- **Winston** - Structured logging
- **Swagger/OpenAPI** - API documentation
- **Multer** - File uploads

### Frontend
- **React 18** + **TypeScript**
- **React Router v6** - Client-side routing
- **Tailwind CSS** - Utility-first styling
- **Fetch API** - HTTP client

### DevOps
- **Docker** - Containerization (multi-stage)
- **Docker Compose** - Orchestration
- **Nginx** - Reverse proxy (production)

## 🚀 Quick Start

### Prerequisites
- Node.js 20+
- MongoDB (local or MongoDB Atlas)
- Docker (optional but recommended)

### Option 1: Local Development

**Backend**
```bash
cd Backend
npm install
cp .env.example .env       # Edit with your MongoDB URI
npm run build              # Compile TypeScript
npm run dev                # Start dev server (hot reload)
```
→ Server: http://localhost:5000

**Frontend** (in new terminal)
```bash
cd Frontend
npm install
npm start
```
→ App: http://localhost:3000

### Option 2: Docker (Recommended)

```bash
# 1. Create environment file
cp .env.docker.example .env

# 2. Start all services
docker-compose up -d

# 3. Verify services
docker-compose ps
```

**Access:**
- Frontend: http://localhost:3000
- Backend: http://localhost:5000
- MongoDB: localhost:27017
- API Docs: http://localhost:5000/api-docs

## 📖 Documentation

| Document | Purpose |
|----------|---------|
| [QUICK_START.md](QUICK_START.md) | Getting started guide |
| [ADMIN_DASHBOARD_GUIDE.md](ADMIN_DASHBOARD_GUIDE.md) | Admin features & API |
| [DOCKER_GUIDE.md](DOCKER_GUIDE.md) | Comprehensive Docker documentation |
| [DOCKER_QUICK_REFERENCE.md](DOCKER_QUICK_REFERENCE.md) | Docker commands cheat sheet |
| [UPGRADES.md](UPGRADES.md) | What's new in v2.0 |

## 🔧 Available Scripts

### Backend
```bash
npm run build           # Compile TypeScript → dist/
npm run dev             # Development server (ts-node-dev)
npm start               # Production server (compiled JS)
npm run dev:watch       # Watch mode
```

### Frontend
```bash
npm start               # Development server
npm run build           # Production build
npm test                # Run tests
npm run eject           # Eject from Create React App
```

### Docker
```bash
docker-compose up -d    # Start all services
docker-compose down     # Stop services
docker-compose logs -f  # View logs
docker-compose ps       # Check status
```

## 📡 API Endpoints

### Authentication
```
POST   /api/auth/register      Register new user
POST   /api/auth/login         User login
GET    /api/auth/me            Get current user (protected)
```

### Jobs
```
GET    /api/jobs               Get all jobs
GET    /api/jobs/:id           Get job by ID
POST   /api/jobs               Create job (employer only)
PUT    /api/jobs/:id           Update job (employer only)
DELETE /api/jobs/:id           Delete job (employer only)
```

### Applications
```
POST   /api/applications       Apply for job
GET    /api/applications/candidate    Get own applications
GET    /api/applications/job/:jobId   View applicants (employer)
PUT    /api/applications/:id          Update status (employer)
```

### Admin
```
GET    /api/admin/users        List users (with filters)
PUT    /api/admin/users/:id    Block/unblock user
DELETE /api/admin/users/:id    Delete user
GET    /api/admin/jobs         List all jobs
DELETE /api/admin/jobs/:id     Delete job
GET    /api/admin/applications List applications
GET    /api/admin/statistics   Platform stats
```

**Full API Documentation:** http://localhost:5000/api-docs (Swagger UI)

## 🔐 Security Features

| Feature | Implementation |
|---------|----------------|
| **CORS** | Configured for frontend domain |
| **HTTPS Headers** | Helmet.js security middleware |
| **Rate Limiting** | 100 requests/15 minutes per IP |
| **Input Validation** | express-validator on all inputs |
| **Password Hashing** | bcryptjs with salt rounds |
| **Token-based Auth** | JWT with secure signing |
| **File Upload Validation** | MIME type + extension checking |
| **Error Tracking** | Winston logging + console errors |

## 🏗️ Project Structure

```
PORTAL/
├── Backend/                          # Node.js + Express + MongoDB
│   ├── models/                       # TypeScript schemas
│   ├── routes/                       # API endpoints
│   ├── middleware/                   # Auth, upload, admin checks
│   ├── config/                       # Swagger config
│   ├── utils/                        # Logger utilities
│   ├── uploads/                      # User file uploads
│   ├── server.ts                     # Main server file
│   ├── Dockerfile                    # Multi-stage Node build
│   ├── package.json
│   ├── tsconfig.json
│   └── dist/                         # Compiled JS output
│
├── Frontend/                         # React + TypeScript
│   ├── src/
│   │   ├── components/               # React components (TS)
│   │   ├── pages/                    # Page components
│   │   │   ├── AdminDashboard.tsx    # Admin hub
│   │   │   ├── AdminUsers.tsx        # User management
│   │   │   ├── AdminJobs.tsx         # Job management
│   │   │   ├── AdminApplications.tsx # Application tracking
│   │   │   └── ...
│   │   ├── App.tsx                   # Main app
│   │   └── index.js                  # Entry point
│   ├── public/                       # Static files
│   ├── Dockerfile                    # Multi-stage React + Nginx
│   ├── nginx.conf                    # Nginx config
│   ├── tsconfig.json
│   ├── tailwind.config.js
│   └── package.json
│
├── docker-compose.yml                # Service orchestration
├── docker-compose.override.yml       # Dev overrides
├── nginx-proxy.conf                  # Production reverse proxy
├── .env.docker.example               # Docker env template
├── README.md                         # This file
├── QUICK_START.md
├── DOCKER_GUIDE.md
├── ADMIN_DASHBOARD_GUIDE.md
└── UPGRADES.md
```

## 🧪 Testing the Application

### Register & Login
1. Open http://localhost:3000
2. Click "Register" → Create account as Candidate or Employer
3. Login with your credentials

### Try Features
- **Candidate:** Browse jobs → Apply → View applications → Manage profile
- **Employer:** Post job → View applicants → Update application status
- **Admin:** Login (requires admin role) → http://localhost:3000/admin

### API Testing
- Use Swagger UI: http://localhost:5000/api-docs
- Or use curl:
  ```bash
  curl -X GET http://localhost:5000/api/jobs
  ```

## 🚀 Deployment

### Prerequisites
- MongoDB Atlas (or managed MongoDB)
- Deployment platform (Heroku, Railway, AWS, etc.)

### Using Docker (Recommended)

```bash
# 1. Build images
docker-compose build

# 2. Tag images
docker tag pronexus-backend:latest myregistry/pronexus-backend:1.0.0
docker tag pronexus-frontend:latest myregistry/pronexus-frontend:1.0.0

# 3. Push to registry
docker push myregistry/pronexus-backend:1.0.0
docker push myregistry/pronexus-frontend:1.0.0

# 4. Deploy
docker-compose -f docker-compose.yml up -d
```

### Environment Variables for Production

**Backend (.env)**
```env
NODE_ENV=production
PORT=5000
MONGO_URI=mongodb+srv://user:pass@cluster.mongodb.net/pronexus_db
JWT_SECRET=generate-a-strong-random-key-64-chars
API_URL=https://api.yourdomain.com
CORS_ORIGIN=https://yourdomain.com
```

**Frontend (.env.local)**
```env
REACT_APP_API_URL=https://api.yourdomain.com
REACT_APP_ENV=production
```

### Post-Deployment Checklist
- [ ] Test all features in production
- [ ] Set up monitoring (Sentry, LogRocket)
- [ ] Configure SSL certificates
- [ ] Set up automated backups for MongoDB
- [ ] Enable database authentication
- [ ] Review security headers
- [ ] Set up log aggregation
- [ ] Create admin user

## 📊 Database Models

### User
```typescript
{
  _id: ObjectId,
  name: string,
  email: string (unique),
  password: string (hashed),
  role: 'candidate' | 'employer' | 'admin',
  isBlocked?: boolean,
  profile: {
    bio?: string,
    skills?: string[],
    experience?: string,
    resume?: string,
    profilePicture?: string,
    company?: string,
    location?: string
  },
  createdAt: Date,
  updatedAt: Date
}
```

### Job
```typescript
{
  _id: ObjectId,
  jobTitle: string,
  description: string,
  companyName: string,
  location: string,
  salary?: string,
  requirements: string[],
  employerId: ObjectId,
  createdAt: Date
}
```

### Application
```typescript
{
  _id: ObjectId,
  jobId: ObjectId,
  candidateId: ObjectId,
  status: 'pending' | 'accepted' | 'rejected',
  appliedAt: Date
}
```

## 🎨 Features Showcase

### User Roles & Permissions
| Action | Candidate | Employer | Admin |
|--------|-----------|----------|-------|
| Browse jobs | ✅ | ✅ | ✅ |
| Apply for job | ✅ | ❌ | ❌ |
| Post job | ❌ | ✅ | ✅ |
| View applicants | ❌ | ✅ | ✅ |
| Manage admin panel | ❌ | ❌ | ✅ |
| View statistics | ✅ | ✅ | ✅ |

### Admin Dashboard
- **Statistics** - Total users, candidates, employers, jobs, applications
- **User Management** - Block/unblock, delete users
- **Job Management** - View and delete job postings
- **Application Tracking** - Monitor application statuses
- **API Documentation** - Interactive Swagger UI

## 🛠️ Development Workflow

### Local Development
```bash
# Terminal 1: Backend
cd Backend && npm run dev

# Terminal 2: Frontend
cd Frontend && npm start
```

### With Docker
```bash
docker-compose up -d

# Monitor
docker-compose logs -f

# Stop
docker-compose down
```

### Making Changes
- Backend changes auto-reload with ts-node-dev
- Frontend changes auto-reload with React hot reload
- Database changes reflected immediately (no migrations)

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| Port 3000 in use | `lsof -i :3000` then `kill -9 <PID>` |
| Port 5000 in use | `lsof -i :5000` then `kill -9 <PID>` |
| MongoDB connection error | Verify MONGO_URI in .env |
| CORS errors | Check CORS_ORIGIN in Backend/.env |
| Admin panel not showing | Verify user role is 'admin' in DB |
| Files not uploading | Check Backend/uploads/ permissions |

## 📈 Performance Tips

- Database queries are optimized with Mongoose indexing
- Frontend builds are optimized with React lazy loading
- Docker multi-stage builds reduce image size by 64-98%
- Nginx compression reduces network transfer
- Winston logging is non-blocking

## 🤝 Contributing

1. Clone repository
2. Create feature branch: `git checkout -b feature/YourFeature`
3. Commit changes: `git commit -m 'Add YourFeature'`
4. Push to branch: `git push origin feature/YourFeature`
5. Open Pull Request

## 📄 License

This project is open source and available under the MIT License.

## 📞 Support

For issues, questions, or suggestions:

1. Check [DOCKER_GUIDE.md](DOCKER_GUIDE.md) for Docker issues
2. Check [ADMIN_DASHBOARD_GUIDE.md](ADMIN_DASHBOARD_GUIDE.md) for admin features
3. Review [UPGRADES.md](UPGRADES.md) for recent changes
4. Check logs: `docker-compose logs -f <service>`

## 🎓 Learning Resources

- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Express.js Documentation](https://expressjs.com/)
- [MongoDB Manual](https://docs.mongodb.com/manual/)
- [React Documentation](https://react.dev/)
- [Docker Documentation](https://docs.docker.com/)

## 🔄 Version History

### v2.0 (April 2026)
- ✅ Full TypeScript migration
- ✅ Admin Dashboard with CRUD operations
- ✅ Docker containerization (multi-stage)
- ✅ Swagger API documentation
- ✅ Enhanced security (Helmet, rate limiting)
- ✅ Winston structured logging
- ✅ Dark mode support

### v1.0 (Initial Release)
- Core job portal functionality
- User authentication
- Job posting and applications

---

**Status:** ✅ Production Ready | **Version:** 2.0 | **Last Updated:** April 7, 2026

**Made with ❤️ for final year project**