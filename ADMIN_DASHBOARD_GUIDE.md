# Admin Dashboard & Management System

## Overview

The ProNexus Job Portal now includes a complete Admin Dashboard with comprehensive platform management tools. Admins can manage users, jobs, and applications with full CRUD operations and advanced filtering capabilities.

## Features Implemented

### 1. Admin Dashboard (Main Hub)
**Location:** `Frontend/src/pages/AdminDashboard.tsx`

Main admin interface displaying:
- **Statistics Cards:**
  - Total Users count
  - Candidates count
  - Employers count
  - Blocked Users count
  - Total Jobs count
  - Total Applications count

- **Quick Links:**
  - Manage Users
  - Manage Jobs
  - Manage Applications
  - View API Documentation (Swagger/OpenAPI)

**Access:** `/admin` (Admin users only)

### 2. User Management Page
**Location:** `Frontend/src/pages/AdminUsers.tsx`

Complete user management interface with:
- **Filtering Options:**
  - All Users
  - Candidates only
  - Employers only

- **User Information Display:**
  - Name
  - Email
  - Role (Candidate/Employer/Admin)
  - Status (Active/Blocked)
  - Join Date

- **Actions:**
  - Block/Unblock user (prevents login and platform access)
  - Delete user (with cascade deletion of jobs and applications)

**Access:** `/admin/users`

### 3. Jobs Management Page
**Location:** `Frontend/src/pages/AdminJobs.tsx`

Job listing and management interface with:
- **Search Functionality:**
  - Search by job title
  - Search by company name
  - Search by location

- **Job Information Display:**
  - Job Title
  - Company Name
  - Location
  - Posted Date

- **Actions:**
  - Delete job (with confirmation; cascades delete all related applications)

**Access:** `/admin/jobs`

### 4. Applications Management Page
**Location:** `Frontend/src/pages/AdminApplications.tsx`

Application tracking and management with:
- **Filtering Options:**
  - All Applications
  - Pending applications
  - Accepted applications
  - Rejected applications

- **Application Information Display:**
  - Candidate name
  - Job title applied for
  - Application status
  - Application date

**Access:** `/admin/applications`

## Backend API Endpoints

All endpoints require admin authentication. Access with Bearer token from admin user.

### User Management Endpoints
```
GET /api/admin/users
  - Query Params: ?role=candidate|employer (optional)
  - Returns: Array of all users
  
PUT /api/admin/users/{userId}
  - Body: { isBlocked: boolean }
  - Returns: Updated user object
  
DELETE /api/admin/users/{userId}
  - Returns: Success message
  - Cascades: Deletes all jobs and applications by user
```

### Jobs Management Endpoints
```
GET /api/admin/jobs
  - Returns: Array of all jobs
  
DELETE /api/admin/jobs/{jobId}
  - Returns: Success message
  - Cascades: Deletes all applications for job
```

### Applications Management Endpoints
```
GET /api/admin/applications
  - Query Params: ?status=pending|accepted|rejected (optional)
  - Returns: Array of applications matching filter
```

### Statistics Endpoint
```
GET /api/admin/statistics
  - Returns: {
      totalUsers: number,
      totalCandidates: number,
      totalEmployers: number,
      blockedUsers: number,
      totalJobs: number,
      totalApplications: number,
      acceptanceRate: number
    }
```

**Base URL:** `http://localhost:5000` (backend) or `http://localhost:3000` (frontend with proxy)

## API Documentation

Interactive API documentation available at:
```
http://localhost:5000/api-docs
```

Features:
- Interactive Swagger UI
- Try-it-out functionality for all endpoints
- Bearer token authentication
- Complete endpoint documentation with request/response schemas

## Authentication & Authorization

### Admin Role
- Assigned in User model: `role: 'admin'`
- Required for all `/admin/*` endpoints
- Enforced by `adminAuth` middleware on backend
- Frontend routes redirect non-admin users to home page

### How to Create Admin User
1. Use MongoDB directly or admin panel
2. Update user's `role` field to `'admin'`
3. Example (MongoDB):
   ```javascript
   db.users.updateOne(
     { email: "admin@pronexus.com" },
     { $set: { role: "admin" } }
   )
   ```

## Frontend Components Structure

```
Frontend/src/
├── pages/
│   ├── AdminDashboard.tsx        (Main dashboard)
│   ├── AdminUsers.tsx            (User management)
│   ├── AdminJobs.tsx             (Job management)
│   ├── AdminApplications.tsx     (Application management)
│   └── ...
├── components/
│   ├── Navbar.tsx               (Updated with Admin link)
│   └── ...
└── App.tsx                       (Updated with admin routes)
```

## Backend Components Structure

```
Backend/src/
├── routes/
│   ├── admin.ts                 (All admin endpoints)
│   └── ...
├── middleware/
│   ├── adminAuth.ts             (Admin authorization)
│   └── ...
├── config/
│   ├── swagger.ts               (OpenAPI spec)
│   └── ...
└── ...
```

## UI/UX Features

### Styling
- **Dark Mode Compatible:** Full dark mode support with Tailwind CSS
- **Responsive Design:** Works on all screen sizes
- **Consistent Theming:** Matches existing ProNexus design system

### Visual Indicators
- **Role Badges:** Different colors for candidate/employer/admin
- **Status Badges:** Color-coded status displays (active/blocked/pending/accepted/rejected)
- **Action Buttons:** Clear, color-coded actions (delete=red, block=yellow, etc.)

### Feedback
- **Confirmation Dialogs:** Destructive actions require confirmation
- **Toast Alerts:** Success/error messages for user actions
- **Loading States:** Loading indicators while fetching data

## Data Flow

### User Management Flow
1. Admin visits `/admin/users`
2. Frontend fetches `GET /api/admin/users`
3. Backend validates admin role via `adminAuth` middleware
4. Server returns filtered user list
5. Admin selects filter (role/status) or performs action
6. Frontend updates via **PUT** (block/unblock) or **DELETE** endpoints
7. Backend cascades deletions if user is deleted
8. Frontend refreshes list and shows confirmation

### Jobs Management Flow
1. Admin visits `/admin/jobs`
2. Frontend fetches `GET /api/admin/jobs`
3. Admin can search by title/company/location (client-side filtering)
4. Admin deletes job → Frontend sends `DELETE /api/admin/jobs/{id}`
5. Backend deletes job and cascades to delete all applications
6. Frontend refreshes and confirms deletion

### Statistics Flow
1. AdminDashboard component loads
2. Fetches `GET /api/admin/statistics`
3. Backend aggregates data from all collections
4. Returns calculated totals and percentages
5. Frontend renders in statistics cards

## Security Features

### Authentication
- JWT token required for all admin endpoints
- Token extracted from `Authorization: Bearer <token>` header
- Token validated on every request

### Authorization
- `adminAuth` middleware checks `req.user.role === 'admin'`
- Non-admin requests return 403 Forbidden
- Admin status also checked on frontend (with redirect to home)

### Data Protection
- Cascade deletion ensures referential integrity
- Delete operations require confirmation dialogs
- Block operations are reversible

## Performance Optimizations

### Frontend
- Component-level state management with React hooks
- Efficient re-renders with proper dependency arrays
- Client-side filtering for search (low latency)

### Backend
- Query filtering at database level for role/status
- Aggregate pipelines for statistics calculation
- Indexing on commonly queried fields (role, status)

## Testing Checklist

- [ ] Create test admin user (role: 'admin')
- [ ] Test admin access to `/admin` (redirect if non-admin)
- [ ] Test user management (filter, block, delete)
- [ ] Test job management (search, delete with cascades)
- [ ] Test application filtering (by status)
- [ ] Test statistics accuracy
- [ ] Test Swagger UI at `/api-docs`
- [ ] Test cascade deletions (verify jobs/apps deleted with user)
- [ ] Test permission errors (401/403 codes)
- [ ] Test dark mode compatibility

## Future Enhancements

### Immediate (Phase 3)
- [ ] Pagination for large datasets
- [ ] Bulk operations (delete multiple users/jobs)
- [ ] Advanced search/filtering (date ranges, etc.)
- [ ] Export to CSV functionality

### Long-term (Phase 4)
- [ ] Admin audit logs (track all admin actions)
- [ ] Analytics dashboard (charts, trends)
- [ ] Email notifications to admins
- [ ] Admin activity timeline
- [ ] User behavior analytics
- [ ] Platform health metrics

## Troubleshooting

### Admin Link Not Showing in Navbar
**Solution:** Ensure user object in localStorage has `role: 'admin'` field set correctly

### 403 Forbidden on Admin Endpoints
**Solution:** Check that JWT token is included in Authorization header and user role is 'admin'

### Cascade Deletion Not Working
**Solution:** Verify Job and Application documents have correct userId/jobId references

### Statistics Not Updating
**Solution:** Ensure both User and Job collections have correct data structure

## Dependencies

### Backend
- `express`: Web framework
- `swagger-ui-express`: API documentation UI
- `swagger-jsdoc`: OpenAPI spec generator
- `mongoose`: MongoDB ODM

### Frontend
- `react`: UI library
- `react-router-dom`: Client-side routing
- `tailwind-css`: Styling

## File Locations

**Backend:**
- Routes: `Backend/routes/admin.ts`
- Middleware: `Backend/middleware/adminAuth.ts`
- Config: `Backend/config/swagger.ts`
- Model: `Backend/models/User.ts` (updated)

**Frontend:**
- Dashboard: `Frontend/src/pages/AdminDashboard.tsx`
- Users: `Frontend/src/pages/AdminUsers.tsx`
- Jobs: `Frontend/src/pages/AdminJobs.tsx`
- Applications: `Frontend/src/pages/AdminApplications.tsx`
- App: `Frontend/src/App.tsx` (updated)
- Navbar: `Frontend/src/components/Navbar.tsx` (updated)

## Production Deployment Notes

1. Ensure `REACT_APP_API_URL` environment variable points to backend
2. Admin user must be created before deployment
3. JWT secrets configured in backend environment
4. CORS enabled for frontend domain
5. HTTPS enabled for secure token transmission
6. API rate limiting configured
7. Database backups scheduled
