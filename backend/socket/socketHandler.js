const jwt = require('jsonwebtoken');
const User = require('../models/User');

const socketHandler = (io) => {
  io.use(async (socket, next) => {
    try {
      const token = socket.handshake.auth.token;
      if (!token) return next(new Error('Authentication error'));
      
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      socket.user = await User.findById(decoded.id).select('-password');
      next();
    } catch (err) {
      next(new Error('Authentication error'));
    }
  });

  io.on('connection', (socket) => {
    console.log(`Connected: ${socket.user.name} (${socket.id})`);

    // Join default rooms
    socket.join('region:global');
    if (socket.user.role === 'admin') socket.join('admin');
    socket.join(`user:${socket.user._id}`);

    // Incident Events
    socket.on('incident:create', (data) => {
      io.to('admin').to('region:global').emit('incident:new', data);
    });

    socket.on('incident:update', (data) => {
      io.to('region:global').emit('incident:updated', data);
    });

    // Task Events
    socket.on('task:claim', (data) => {
      io.to('admin').emit('task:claimed', { ...data, volunteer: socket.user.name });
    });

    socket.on('task:statusUpdate', (data) => {
      io.to('admin').emit('task:updated', data);
    });

    // Messaging
    socket.on('message:send', (data) => {
      // data: { room, text, senderName, role }
      io.to(data.room).emit('message:new', data);
    });

    socket.on('join:room', (room) => {
      socket.join(room);
    });

    // Location Tracking
    socket.on('user:locationUpdate', async (coords) => {
      await User.findByIdAndUpdate(socket.user._id, {
        location: { type: 'Point', coordinates: [coords.lng, coords.lat] }
      });
      io.to('admin').emit('responder:moved', { userId: socket.user._id, coords });
    });

    socket.on('disconnect', () => {
      if (socket.user.role !== 'citizen') {
        io.to('admin').emit('responder:offline', socket.user._id);
      }
      console.log('User disconnected');
    });
  });
};

module.exports = socketHandler;