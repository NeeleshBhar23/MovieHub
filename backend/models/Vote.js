import mongoose from 'mongoose';

const voteSchema = new mongoose.Schema({
  user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  movie_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Movie', required: true },
  vote_type: { type: String, enum: ['up', 'down'], required: true }, 
  created_at: { type: Date, default: Date.now },
});

voteSchema.index({ user_id: 1, movie_id: 1 }, { unique: true });

const Vote = mongoose.model('Vote', voteSchema);
export default Vote;