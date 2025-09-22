import express from 'express';
import Movie from '../models/Movie.js';
import Vote from '../models/Vote.js';

import auth from '../middleware/auth.js'; 
import admin from '../middleware/admin.js';
import Comment from '../models/Comment.js';
const router = express.Router();

// --- Get All Movies, Sorted by Score ---
router.get('/',  async (req, res) => {
  try {
    const movies = await Movie.aggregate([
      {
        $lookup: { 
          from: 'votes',
          localField: '_id',
          foreignField: 'movie_id',
          as: 'votes'
        }
      },
      {
        $addFields: { 
          score: {
            $reduce: {
              input: '$votes',
              initialValue: 0,
              in: {
                $add: [
                  '$$value',
                  { $cond: [{ $eq: ['$$this.vote_type', 'up'] }, 1, -1] }
                ]
              }
            }
          }
        }
      },
      { $sort: { score: -1 } }
    ]);
    res.json(movies);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});


// --- Suggest a New Movie ---
router.post('/', auth, async (req, res) => {
  try {
    const { title, description } = req.body;
    const added_by = req.user.id; 

    const newMovie = new Movie({
      title,
      description,
      added_by,
    
    });

    const movie = await newMovie.save();
    res.status(201).json(movie);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});


// --- Vote on a Movie ---
router.post('/:id/vote', auth, async (req, res) => {
  try {
    const { vote_type } = req.body; 
    const movie_id = req.params.id;
    const user_id = req.user.id; 

    const existingVote = await Vote.findOne({ user_id, movie_id });

    if (existingVote) {
      if (existingVote.vote_type === vote_type) {
        await Vote.findByIdAndDelete(existingVote._id);
        res.status(200).json({ message: 'Vote removed.' });
      } else {
        existingVote.vote_type = vote_type;
        await existingVote.save();
        res.status(200).json({ message: 'Vote updated.', vote: existingVote });
      }
    } else {
      const newVote = new Vote({ user_id, movie_id, vote_type });
      await newVote.save();
      res.status(201).json({ message: 'Vote cast.', vote: newVote });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});
router.delete('/:movieId', admin, async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.movieId);
    if (!movie) {
      return res.status(404).json({ msg: 'Movie not found' });
    }

    await Movie.findByIdAndDelete(req.params.movieId);
    await Comment.deleteMany({ movie_id: req.params.movieId });
    await Vote.deleteMany({ movie_id: req.params.movieId });

    res.json({ msg: 'Movie and all associated data removed' });
  } catch (error) {
    console.error(error.message);
    res.status(500).send('Server Error');
  }
});


export default router;