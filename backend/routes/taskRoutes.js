const express = require('express');
const router = express.Router();
const { getTasks, createTask, claimTask, updateTaskStatus, deleteTask } = require('../controllers/taskController');
const { protect } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');

router.route('/')
  .get(protect, getTasks)
  .post(protect, authorize('admin'), createTask);

router.put('/:id/claim', protect, authorize('volunteer'), claimTask);
router.put('/:id/status', protect, updateTaskStatus);
router.delete('/:id', protect, authorize('admin'), deleteTask);

module.exports = router;