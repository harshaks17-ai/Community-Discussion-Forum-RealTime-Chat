import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import Message from '../models/Message.js';

const onlineUsers = new Map();

export function registerSocketHandlers(io) {
  io.use(async (socket, next) => {
    try {
      const token = socket.handshake.auth?.token;
      if (!token) return next(new Error('Socket authentication required'));
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'dev_secret_change_me');
      const user = await User.findById(decoded.id).select('name username avatarColor');
      if (!user) return next(new Error('Socket user not found'));
      socket.user = user;
      next();
    } catch (error) {
      next(new Error('Invalid socket token'));
    }
  });

  io.on('connection', (socket) => {
    onlineUsers.set(socket.user._id.toString(), {
      _id: socket.user._id,
      name: socket.user.name,
      username: socket.user.username,
      avatarColor: socket.user.avatarColor
    });

    socket.join('global');
    io.to('global').emit('presence:update', Array.from(onlineUsers.values()));

    socket.on('room:join', (room) => {
      socket.join(room);
      socket.emit('room:joined', room);
    });

    socket.on('typing:start', ({ room }) => {
      socket.to(room).emit('typing:update', { user: socket.user.name, room });
    });

    socket.on('typing:stop', ({ room }) => {
      socket.to(room).emit('typing:update', { user: '', room });
    });

    socket.on('message:send', async ({ room = 'global', body, kind = 'channel', recipient }) => {
      if (!body?.trim()) return;
      const message = await Message.create({
        channel: room,
        sender: socket.user._id,
        body: body.trim(),
        kind,
        recipient
      });
      const populated = await message.populate('sender', 'name username avatarColor');
      io.to(room).emit('message:new', populated);
    });

    socket.on('disconnect', () => {
      onlineUsers.delete(socket.user._id.toString());
      io.to('global').emit('presence:update', Array.from(onlineUsers.values()));
    });
  });
}

