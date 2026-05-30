import Comment from '../models/Comment.js';
import Discussion from '../models/Discussion.js';
import Notification from '../models/Notification.js';

const populateAuthor = { path: 'author', select: 'name username avatarColor reputation role' };

export async function addComment(req, res, next) {
  try {
    const { body } = req.body;
    const discussion = await Discussion.findById(req.params.discussionId).populate('author', 'name');
    if (!discussion) return res.status(404).json({ message: 'Discussion not found' });
    if (discussion.status === 'locked') return res.status(423).json({ message: 'Discussion is locked' });

    const comment = await Comment.create({
      discussion: discussion._id,
      author: req.user._id,
      body
    });

    if (discussion.author._id.toString() !== req.user._id.toString()) {
      await Notification.create({
        user: discussion.author._id,
        message: `${req.user.name} commented on your discussion`,
        link: `/discussions/${discussion._id}`,
        type: 'comment'
      });
    }

    const populated = await comment.populate(populateAuthor);
    req.app.get('io').to(`discussion:${discussion._id}`).emit('comment:new', populated);
    res.status(201).json(populated);
  } catch (error) {
    next(error);
  }
}

export async function voteComment(req, res, next) {
  try {
    const comment = await Comment.findById(req.params.id);
    if (!comment) return res.status(404).json({ message: 'Comment not found' });

    const userId = req.user._id.toString();
    const hasVoted = comment.votes.some((id) => id.toString() === userId);
    comment.votes = hasVoted
      ? comment.votes.filter((id) => id.toString() !== userId)
      : [...comment.votes, req.user._id];
    await comment.save();

    res.json({ votes: comment.votes.length, voted: !hasVoted });
  } catch (error) {
    next(error);
  }
}

export async function acceptComment(req, res, next) {
  try {
    const comment = await Comment.findById(req.params.id).populate('discussion');
    if (!comment) return res.status(404).json({ message: 'Comment not found' });
    if (comment.discussion.author.toString() !== req.user._id.toString() && req.user.role === 'member') {
      return res.status(403).json({ message: 'Only the author or moderator can accept answers' });
    }

    await Comment.updateMany({ discussion: comment.discussion._id }, { isAccepted: false });
    comment.isAccepted = true;
    await comment.save();
    await Discussion.findByIdAndUpdate(comment.discussion._id, { status: 'answered' });
    res.json(await comment.populate(populateAuthor));
  } catch (error) {
    next(error);
  }
}

