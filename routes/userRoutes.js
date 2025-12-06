const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

// Basic CRUD Operations
router.post('/create-user', userController.createUser);
router.get('/read-user', userController.readUser);
router.put('/update-user/:id', userController.updateUser);
router.delete('/delete-user/:id', userController.deleteUser);

// User Operations
router.get('/all-users', userController.getAllUsers);
router.get('/user/:id', userController.getUserById);
router.post('/login', userController.loginUser);
router.post('/logout', userController.logoutUser);

// Profile Operations
router.put('/change-password/:id', userController.changePassword);
router.put('/update-profile/:id', userController.updateProfile);
router.post('/upload-profile-picture/:id', userController.uploadProfilePicture);

// Admin Operations
router.put('/make-admin/:id', userController.makeAdmin);
router.put('/remove-admin/:id', userController.removeAdmin);

// Search & Filter
router.get('/search', userController.searchUsers);
router.get('/filter', userController.filterUsers);

// Block/Unblock
router.patch('/block-user/:id', userController.blockUser);
router.patch('/unblock-user/:id', userController.unblockUser);

// Email Verification
router.post('/verify-email/:id', userController.verifyEmail);
router.post('/resend-verification', userController.resendVerification);

// Account Deletion
router.delete('/delete-account/:id', userController.deleteAccount);

module.exports = router;