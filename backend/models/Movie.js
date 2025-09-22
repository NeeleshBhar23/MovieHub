import mongoose from 'mongoose';

const movieSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  added_by: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },  
  created_at: { type: Date, default: Date.now },
});

const Movie = mongoose.model('Movie', movieSchema);
export default Movie;