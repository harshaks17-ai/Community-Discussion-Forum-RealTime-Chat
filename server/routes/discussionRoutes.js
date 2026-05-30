import express from 'express';
import {
  createDiscussion,
  discussionStats,
  getDiscussion,
  listDiscussions,
  moderateDiscussion,
  voteDiscussion
} from '../controllers/discussionController.js';
import { moderatorOnly, protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', protect, listDiscussions);
router.post('/', protect, createDiscussion);
router.get('/stats/summary', protect, discussionStats);
router.get('/:id', protect, getDiscussion);
router.post('/:id/vote', protect, voteDiscussion);
router.patch('/:id/moderate', protect, moderatorOnly, moderateDiscussion);

export default router;

