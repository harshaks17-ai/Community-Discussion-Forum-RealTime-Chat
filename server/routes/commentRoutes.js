import express from 'express';
import { acceptComment, addComment, voteComment } from '../controllers/commentController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/:discussionId', protect, addComment);
router.post('/:id/vote', protect, voteComment);
router.post('/:id/accept', protect, acceptComment);

export default router;

