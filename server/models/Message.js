import mongoose from 'mongoose';

const messageSchema = new mongoose.Schema(
  {
    channel: { type: String, required: true, index: true },
    sender: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    body: { type: String, required: true },
    kind: { type: String, enum: ['channel', 'dm'], default: 'channel' },
    recipient: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
  },
  { timestamps: true }
);

export default mongoose.model('Message', messageSchema);

