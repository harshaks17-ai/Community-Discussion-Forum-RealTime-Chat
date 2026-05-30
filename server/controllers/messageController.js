import Message from '../models/Message.js';

export async function getMessages(req, res, next) {
  try {
    const { channel = 'global' } = req.query;
    const messages = await Message.find({ channel })
      .populate('sender', 'name username avatarColor')
      .sort({ createdAt: -1 })
      .limit(80);
    res.json(messages.reverse());
  } catch (error) {
    next(error);
  }
}

