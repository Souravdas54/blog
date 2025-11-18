# Product-Management-System-Exam
# Third-Assessment-Project-Blog-User-Management-System
. You will build a Blog & User 
Management System using Node.js, Express, MongoDB, EJS, authentication,
role-based access, file uploads, and flash messages.
Roles
• User → Can register, login, create/update/delete their own blogs.
• Admin (Super Admin) → Can manage all blogs and all users.
Authentication & User Management
APIs
 POST /api/auth/register → Register new user → Public
 POST /api/auth/login → Login → Public
 GET /api/auth/logout → Logout → Protected (User/Admin)
 GET /api/users → Get all users → Protected (Admin only)
 DELETE /api/users/:id → Delete user → Protected (Admin only)
EJS Pages
 /register → Registration form → Public
 /login → Login form → Public
 /dashboard → User dashboard → Protected
 /users → User management page → Protected
Blog Management
APIs
 POST /api/blogs → Create blog → Protected
 GET /api/blogs → List all blogs → Public
 GET /api/blogs/:id → View blog → Public
 PUT /api/blogs/:id → Update blog → Protected
 DELETE /api/blogs/:id → Delete blog (User: Soft delete own blog, Admin: 
Hard delete any blog)
EJS Pages
 /blogs → List all blogs → Public
 /blogs/create → Add new blog form → Protected
 /blogs/edit/:id → Edit blog form → Protected
 /blogs/:id → View single blog → Public
File Upload (Multer)
• User profile image (optional) → Protected (User/Admin during registration 
or profile update)
• Blog image → Protected (User/Admin when creating/updating blog)
• On update → Replace old image
• On delete → Unlink image
Flash Messages
• After login/logout
• After blog create/update/delete
• After user management actions (admin side)
Final Deliverables
 APIs: Auth (Register/Login/Logout), User Management, Blog CRUD
 EJS Pages: Register, Login, Dashboard, Blogs (list/create/edit/view), 
Users (Admin only)
 Super Admin (Admin portal): Yes → Can manage both blogs and users
 Learning Outcomes: Combines First + Second + Third Assessment → 
APIs, EJS, Auth, Sessions, JWT, Roles, File Uploads, Flash
