const express = require('express');
const { protect, authorize } = require('../middleware/auth');
const {
  getUsers,
  getUser,
  updateUser,
  deleteUser,
  getUserStats,
  getTechniciansForClients,
} = require('../controllers/userController');

const router = express.Router();

// Public route for clients to view technicians
router.get('/technicians', getTechniciansForClients);

router.use(protect); // All other routes protected

router.get('/', authorize('manager', 'admin'), getUsers);
router.get('/stats', authorize('manager', 'admin'), getUserStats);
router.get('/:id', getUser);
router.put('/:id', updateUser);
router.delete('/:id', authorize('admin'), deleteUser);

module.exports = router;
