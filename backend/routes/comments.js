import express from 'express';
import Comment from '../models/Comment.js';
import auth from '../middleware/auth.js';
import admin from '../middleware/admin.js'; 

const router = express.Router();

// --- GET all comments for a specific movie ---
router.get('/:movieId', async (req, res) => {
  try {
    const comments = await Comment.find({ movie_id: req.params.movieId })
      .populate('user_id', 'name') 
      .sort({ created_at: -1 }); 
    res.json(comments);
  } catch (err) {
    res.status(500).json({ message: 'Server Error' });
  }
});

// --- POST a new comment on a movie ---
router.post('/:movieId', auth, async (req, res) => {
  try {
    const { body } = req.body;
    if (!body) {
      return res.status(400).json({ message: 'Comment body cannot be empty.' });
    }

    const newComment = new Comment({
      body,
      user_id: req.user.id, 
      movie_id: req.params.movieId, 
    });

    const savedComment = await newComment.save();
    const populatedComment = await Comment.findById(savedComment._id).populate('user_id', 'name');
    
    res.status(201).json(populatedComment);
  } catch (err) {
    res.status(500).json({ message: 'Server Error' });
  }
});

// --- DELETE a comment (Admin only) ---
router.delete('/:commentId', admin, async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.commentId);
    if (!comment) {
      return res.status(404).json({ msg: 'Comment not found' });
    }

    await Comment.findByIdAndDelete(req.params.commentId);
    res.json({ msg: 'Comment removed' });
  } catch (error) {
    console.error(error.message);
    res.status(500).send('Server Error');
  }
});

export default router;