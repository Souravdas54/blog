const express = require('express');
const userRouter = express.Router();
const userController = require('../controllers/UserController');
const { requireAdmin } = require('../middleware/authMiddleware');

// API Routes
userRouter.get('/api/users', requireAdmin, userController.getAllUsers);
userRouter.delete('/api/users/:id', requireAdmin, userController.deleteUser);

// EJS Routes
userRouter.get('/users', requireAdmin, userController.showUserManagement);

module.exports = userRouter;