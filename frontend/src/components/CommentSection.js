import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:5001/api';

function CommentSection({ movieId , user}) {
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');

  const fetchComments = useCallback(async () => {
    try {
      const res = await axios.get(`${API_URL}/comments/${movieId}`);
      setComments(res.data);
    } catch (err) {
      console.error('Failed to fetch comments', err);
    }
  }, [movieId]);

  useEffect(() => {
    fetchComments();
  }, [fetchComments]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    try {
      const res = await axios.post(`${API_URL}/comments/${movieId}`, { body: newComment });
      
      setComments([res.data, ...comments]);
      setNewComment(''); 
    } catch (err) {
      console.error('Failed to post comment', err);
      alert('You must be logged in to comment.');
    }
  };

   const handleDeleteComment = async (commentId) => {
    if (window.confirm('Are you sure you want to delete this comment?')) {
      try {
        await axios.delete(`${API_URL}/comments/${commentId}`);
        setComments(comments.filter(c => c._id !== commentId));
      } catch (err) {
        console.error('Failed to delete comment', err);
        alert('Error: Could not delete comment.');
      }
    }
  };

  return (
    <div className="comment-section">
      <h4>Discussion</h4>
      <form onSubmit={handleSubmit} className="comment-form">
        <textarea
          placeholder="Add a comment..."
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
        />
        <button type="submit">Post</button>
      </form>
     <div className="comment-list">
        {comments.map((comment) => (
          <div key={comment._id} className="comment">
            <p className="comment-body">{comment.body}</p>
            <div className="comment-footer">
              <p className="comment-author">
                - {comment.user_id ? comment.user_id.name : 'Anonymous'}
              </p>
              
              {user?.role === 'admin' && (
                <button onClick={() => handleDeleteComment(comment._id)} className="delete-btn-comment">
                  Delete
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CommentSection;