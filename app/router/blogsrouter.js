const express = require('express');
const blogrouter = express.Router();
const blogController = require('../controllers/blogController');
const { requireAuth, checkOwnership } = require('../middleware/authMiddleware');
const { uploadBlog, handleUploadError } = require('../middleware/uploadMiddleware');

// API Routes
blogrouter.post('/api/blogs', requireAuth, uploadBlog, handleUploadError, blogController.createBlog);
blogrouter.get('/api/blogs', blogController.getAllBlogs);
blogrouter.get('/api/blogs/:id', blogController.getBlog);
blogrouter.put('/api/blogs/:id', requireAuth, checkOwnership, uploadBlog, handleUploadError, blogController.updateBlog);
blogrouter.delete('/api/blogs/:id', requireAuth, checkOwnership, blogController.deleteBlog);

// EJS Routes
blogrouter.get('/blogs', blogController.showBlogs);
blogrouter.get('/blogs/create', requireAuth, blogController.getCreateBlog);
blogrouter.get('/blogs/edit/:id', requireAuth, checkOwnership, blogController.showEditForm);
blogrouter.get('/blogs/:id', blogController.showBlog);

module.exports = blogrouter;