import Discussion from '../models/Discussion.js';
import Comment from '../models/Comment.js';
import Notification from '../models/Notification.js';

const populateAuthor = { path: 'author', select: 'name username avatarColor reputation role' };

export async function listDiscussions(req, res, next) {
  try {
    const { q = '', tag = '', sort = 'new' } = req.query;
    const filter = {};
    if (q) filter.$text = { $search: q };
    if (tag) filter.tags = tag.toLowerCase();

    const sortMap = {
      new: { isPinned: -1, createdAt: -1 },
      top: { isPinned: -1, votesCount: -1, createdAt: -1 },
      active: { isPinned: -1, updatedAt: -1 }
    };

    const discussions = await Discussion.aggregate([
      { $match: filter },
      { $addFields: { votesCount: { $size: '$votes' } } },
      { $sort: sortMap[sort] || sortMap.new },
      { $limit: 60 }
    ]);

    await Discussion.populate(discussions, populateAuthor);
    res.json(discussions);
  } catch (error) {
    next(error);
  }
}

export async function createDiscussion(req, res, next) {
  try {
    const { title, body, tags = [] } = req.body;
    if (!title || !body) return res.status(400).json({ message: 'Title and body are required' });

    const discussion = await Discussion.create({
      title,
      body,
      tags: tags.map((tag) => tag.toLowerCase().trim()).filter(Boolean),
      author: req.user._id
    });

    req.app.get('io').to('global').emit('notification:new', {
      message: `${req.user.name} started: ${discussion.title}`,
      type: 'discussion',
      link: `/discussions/${discussion._id}`
    });

    const populated = await discussion.populate(populateAuthor);
    res.status(201).json(populated);
  } catch (error) {
    next(error);
  }
}

export async function getDiscussion(req, res, next) {
  try {
    const discussion = await Discussion.findByIdAndUpdate(
      req.params.id,
      { $inc: { views: 1 } },
      { new: true }
    ).populate(populateAuthor);

    if (!discussion) return res.status(404).json({ message: 'Discussion not found' });

    const comments = await Comment.find({ discussion: discussion._id, isHidden: false })
      .populate(populateAuthor)
      .sort({ isAccepted: -1, createdAt: 1 });

    res.json({ discussion, comments });
  } catch (error) {
    next(error);
  }
}

export async function voteDiscussion(req, res, next) {
  try {
    const discussion = await Discussion.findById(req.params.id);
    if (!discussion) return res.status(404).json({ message: 'Discussion not found' });

    const userId = req.user._id.toString();
    const hasVoted = discussion.votes.some((id) => id.toString() === userId);
    discussion.votes = hasVoted
      ? discussion.votes.filter((id) => id.toString() !== userId)
      : [...discussion.votes, req.user._id];
    await discussion.save();

    res.json({ votes: discussion.votes.length, voted: !hasVoted });
  } catch (error) {
    next(error);
  }
}

export async function moderateDiscussion(req, res, next) {
  try {
    const { status, isPinned, isFlagged } = req.body;
    const discussion = await Discussion.findByIdAndUpdate(
      req.params.id,
      { status, isPinned, isFlagged },
      { new: true, runValidators: true }
    ).populate(populateAuthor);

    if (!discussion) return res.status(404).json({ message: 'Discussion not found' });
    res.json(discussion);
  } catch (error) {
    next(error);
  }
}

export async function discussionStats(req, res, next) {
  try {
    const [discussions, comments, notifications] = await Promise.all([
      Discussion.countDocuments(),
      Comment.countDocuments(),
      Notification.countDocuments({ user: req.user._id, read: false })
    ]);

    const tags = await Discussion.aggregate([
      { $unwind: '$tags' },
      { $group: { _id: '$tags', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 10 }
    ]);

    res.json({ discussions, comments, unreadNotifications: notifications, tags });
  } catch (error) {
    next(error);
  }
}

