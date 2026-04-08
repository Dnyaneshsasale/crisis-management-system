const Incident = require('../models/Incident');

// @desc    Get all incidents with geo-filtering
// @route   GET /api/incidents
exports.getIncidents = async (req, res, next) => {
  try {
    const { lat, lng, radius, type, urgency, status } = req.query;
    let query = {};

    if (type) query.type = type;
    if (urgency) query.urgency = urgency;
    if (status) query.status = status;

    if (lat && lng) {
      query.location = {
        $near: {
          $geometry: { type: "Point", coordinates: [parseFloat(lng), parseFloat(lat)] },
          $maxDistance: (parseInt(radius) || 50) * 1000 // Convert km to meters
        }
      };
    }

    const incidents = await Incident.find(query)
      .populate('reportedBy', 'name role')
      .populate('assignedTo', 'name')
      .sort({ createdAt: -1 });

    res.json({ success: true, count: incidents.length, data: incidents });
  } catch (error) {
    next(error);
  }
};

// @desc    Create new incident
// @route   POST /api/incidents
exports.createIncident = async (req, res, next) => {
  try {
    req.body.reportedBy = req.user._id;
    const incident = await Incident.create(req.body);
    
    // Populate for the socket response
    const populatedIncident = await Incident.findById(incident._id).populate('reportedBy', 'name role');
    
    res.status(201).json({ success: true, data: populatedIncident });
  } catch (error) {
    next(error);
  }
};

// @desc    Get incident by ID
// @route   GET /api/incidents/:id
exports.getIncidentById = async (req, res, next) => {
  try {
    const incident = await Incident.findById(req.params.id)
      .populate('reportedBy', 'name role')
      .populate('assignedTo', 'name');

    if (!incident) return res.status(404).json({ success: false, message: 'Incident not found' });
    res.json({ success: true, data: incident });
  } catch (error) {
    next(error);
  }
};

// @desc    Update incident
// @route   PUT /api/incidents/:id
exports.updateIncident = async (req, res, next) => {
  try {
    let incident = await Incident.findById(req.params.id);
    if (!incident) return res.status(404).json({ success: false, message: 'Incident not found' });

    // Only admin or reporter can update
    if (incident.reportedBy.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(401).json({ success: false, message: 'Not authorized' });
    }

    incident = await Incident.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    res.json({ success: true, data: incident });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete incident
// @route   DELETE /api/incidents/:id
exports.deleteIncident = async (req, res, next) => {
  try {
    const incident = await Incident.findById(req.params.id);
    if (!incident) return res.status(404).json({ success: false, message: 'Incident not found' });

    await incident.deleteOne();
    res.json({ success: true, message: 'Incident removed' });
  } catch (error) {
    next(error);
  }
};

// @desc    Upvote incident
// @route   POST /api/incidents/:id/upvote
exports.upvoteIncident = async (req, res, next) => {
  try {
    const incident = await Incident.findByIdAndUpdate(
      req.params.id,
      { $inc: { upvotes: 1 } },
      { new: true }
    );
    res.json({ success: true, data: incident });
  } catch (error) {
    next(error);
  }
};