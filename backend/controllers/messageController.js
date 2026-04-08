const Message = require('../models/Message');

// @desc    Get room messages
// @route   GET /api/messages/:room
exports.getMessages = async (req, res, next) => {
  try {
    const messages = await Message.find({ room: req.params.room })
      .populate('sender', 'name role')
      .sort({ createdAt: -1 })
      .limit(50);

    res.json({ success: true, data: messages.reverse() });
  } catch (error) {
    next(error);
  }
};

// @desc    Send message
// @route   POST /api/messages/:room
exports.sendMessage = async (req, res, next) => {
  try {
    const message = await Message.create({
      room: req.params.room,
      sender: req.user._id,
      text: req.body.text,
      type: req.body.type || 'text'
    });

    const populatedMessage = await Message.findById(message._id).populate('sender', 'name role');
    res.status(201).json({ success: true, data: populatedMessage });
  } catch (error) {
    next(error);
  }
};