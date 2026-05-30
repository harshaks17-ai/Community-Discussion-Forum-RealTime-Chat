import jwt from 'jsonwebtoken';
import User from '../models/User.js';

function signToken(user) {
  return jwt.sign({ id: user._id }, process.env.JWT_SECRET || 'dev_secret_change_me', { expiresIn: '7d' });
}

function userPayload(user) {
  return {
    _id: user._id,
    name: user.name,
    username: user.username,
    email: user.email,
    avatarColor: user.avatarColor,
    bio: user.bio,
    role: user.role,
    reputation: user.reputation
  };
}

export async function register(req, res, next) {
  try {
    const { name, username, email, password } = req.body;
    if (!name || !username || !email || !password) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const exists = await User.findOne({ $or: [{ email }, { username }] });
    if (exists) return res.status(409).json({ message: 'Email or username already exists' });

    const colors = ['#14b8a6', '#f97316', '#8b5cf6', '#ef4444', '#0ea5e9'];
    const user = await User.create({
      name,
      username,
      email,
      password,
      avatarColor: colors[Math.floor(Math.random() * colors.length)]
    });

    res.status(201).json({ token: signToken(user), user: userPayload(user) });
  } catch (error) {
    next(error);
  }
}

export async function login(req, res, next) {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user || !(await user.matchPassword(password))) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }
    res.json({ token: signToken(user), user: userPayload(user) });
  } catch (error) {
    next(error);
  }
}

export async function me(req, res) {
  res.json({ user: userPayload(req.user) });
}

