const Task = require('../models/Task');

// @desc    Get tasks
// @route   GET /api/tasks
exports.getTasks = async (req, res, next) => {
  try {
    let query = {};
    if (req.user.role === 'volunteer') {
      query = { $or: [{ assignedTo: req.user._id }, { status: 'pending' }] };
    }

    const tasks = await Task.find(query)
      .populate('incident', 'title type urgency')
      .populate('assignedTo', 'name')
      .sort({ createdAt: -1 });

    res.json({ success: true, data: tasks });
  } catch (error) {
    next(error);
  }
};

// @desc    Create task
// @route   POST /api/tasks
exports.createTask = async (req, res, next) => {
  try {
    req.body.assignedBy = req.user._id;
    const task = await Task.create(req.body);
    res.status(201).json({ success: true, data: task });
  } catch (error) {
    next(error);
  }
};

// @desc    Claim task
// @route   PUT /api/tasks/:id/claim
exports.claimTask = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ success: false, message: 'Task not found' });

    task.status = 'claimed';
    task.assignedTo = req.user._id;
    task.claimedAt = Date.now();

    await task.save();
    res.json({ success: true, data: task });
  } catch (error) {
    next(error);
  }
};

// @desc    Update task status
// @route   PUT /api/tasks/:id/status
exports.updateTaskStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const task = await Task.findById(req.params.id);

    if (!task) return res.status(404).json({ success: false, message: 'Task not found' });

    task.status = status;
    if (status === 'done') task.completedAt = Date.now();

    await task.save();
    res.json({ success: true, data: task });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete task
// @route   DELETE /api/tasks/:id
exports.deleteTask = async (req, res, next) => {
  try {
    await Task.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Task deleted' });
  } catch (error) {
    next(error);
  }
};