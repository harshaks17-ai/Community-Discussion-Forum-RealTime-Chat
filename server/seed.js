import dotenv from 'dotenv';
import connectDB from './config/db.js';
import User from './models/User.js';
import Discussion from './models/Discussion.js';
import Comment from './models/Comment.js';
import Message from './models/Message.js';
import Notification from './models/Notification.js';

dotenv.config();
await connectDB();

await Promise.all([
  User.deleteMany({}),
  Discussion.deleteMany({}),
  Comment.deleteMany({}),
  Message.deleteMany({}),
  Notification.deleteMany({})
]);

const users = await User.create([
  {
    name: 'Aarav Mehta',
    username: 'aarav',
    email: 'aarav@example.com',
    password: 'password123',
    avatarColor: '#14b8a6',
    bio: 'Frontend learner and React fan.',
    role: 'admin',
    reputation: 130
  },
  {
    name: 'Maya Iyer',
    username: 'maya',
    email: 'maya@example.com',
    password: 'password123',
    avatarColor: '#f97316',
    bio: 'Backend explorer, loves APIs.',
    reputation: 92
  },
  {
    name: 'Rohan Shah',
    username: 'rohan',
    email: 'rohan@example.com',
    password: 'password123',
    avatarColor: '#8b5cf6',
    bio: 'Socket.IO and real-time apps.',
    role: 'moderator',
    reputation: 165
  }
]);

const discussions = await Discussion.create([
  {
    title: 'How should we structure JWT auth in a MERN app?',
    body: 'I am building a course project and want clean authentication with protected routes, token storage, and simple middleware.',
    tags: ['mern', 'jwt', 'backend'],
    author: users[0]._id,
    votes: [users[1]._id, users[2]._id],
    views: 41,
    isPinned: true
  },
  {
    title: 'Best way to show typing indicators with Socket.IO?',
    body: 'I want a smooth chat experience where users can see when someone is typing inside a discussion room.',
    tags: ['socket.io', 'chat', 'realtime'],
    author: users[2]._id,
    votes: [users[0]._id],
    views: 28
  },
  {
    title: 'What screenshots should I add to my GitHub README?',
    body: 'For proof of work, which pages and API outputs should be captured for a full-stack project?',
    tags: ['github', 'readme', 'portfolio'],
    author: users[1]._id,
    votes: [users[0]._id, users[2]._id],
    views: 33
  }
]);

await Comment.create([
  {
    discussion: discussions[0]._id,
    author: users[2]._id,
    body: 'Use a small auth middleware that verifies the Bearer token and attaches req.user. Keep passwords hashed with bcrypt.',
    isAccepted: true,
    votes: [users[0]._id]
  },
  {
    discussion: discussions[1]._id,
    author: users[0]._id,
    body: 'Emit typing:start when the input changes, debounce typing:stop after a short pause, and broadcast only to the current room.',
    votes: [users[1]._id]
  }
]);

await Message.create([
  { channel: 'global', sender: users[0]._id, body: 'Welcome to the community hub!' },
  { channel: 'global', sender: users[2]._id, body: 'Try opening two browsers to test real-time chat.' },
  { channel: `discussion:${discussions[1]._id}`, sender: users[1]._id, body: 'This room is attached to the Socket.IO typing discussion.' }
]);

await Notification.create([
  { user: users[0]._id, message: 'Rohan accepted an answer on your discussion', link: `/discussions/${discussions[0]._id}`, type: 'comment' },
  { user: users[1]._id, message: 'New discussion added in realtime', link: `/discussions/${discussions[1]._id}`, type: 'discussion' }
]);

console.log('Seed complete');
console.log('Demo login: aarav@example.com / password123');
process.exit(0);

