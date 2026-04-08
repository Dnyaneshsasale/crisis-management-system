const express = require('express');
const router = express.Router();
const { getIncidents, createIncident, getIncidentById, updateIncident, deleteIncident, upvoteIncident } = require('../controllers/incidentController');
const { protect } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');

router.route('/')
  .get(getIncidents)
  .post(protect, createIncident);

router.route('/:id')
  .get(getIncidentById)
  .put(protect, updateIncident)
  .delete(protect, authorize('admin'), deleteIncident);

router.post('/:id/upvote', protect, upvoteIncident);

module.exports = router;