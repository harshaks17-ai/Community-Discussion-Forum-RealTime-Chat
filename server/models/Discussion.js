import mongoose from 'mongoose';

const discussionSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    body: { type: String, required: true },
    tags: [{ type: String, lowercase: true, trim: true }],
    author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    votes: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    views: { type: Number, default: 0 },
    status: { type: String, enum: ['open', 'answered', 'locked'], default: 'open' },
    isPinned: { type: Boolean, default: false },
    isFlagged: { type: Boolean, default: false }
  },
  { timestamps: true }
);

discussionSchema.index({ title: 'text', body: 'text', tags: 'text' });

export default mongoose.model('Discussion', discussionSchema);

