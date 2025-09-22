import React, { useState } from 'react'; 
import CommentSection from './CommentSection'; 

function MovieCard({ movie, onVote, user, onDelete }) {
  const [showComments, setShowComments] = useState(false); 

  return (
    <div className="movie-card">
       <div className="card-header">
        <h2>{movie.title}</h2>
        {user?.role === 'admin' && (
          <button onClick={() => onDelete(movie._id)} className="delete-btn">
            ❌
          </button>
        )}
      </div>
      
      <p>{movie.description}</p>
      <div className="card-footer">
        <div className="movie-score">
          <strong>Score: {movie.score}</strong>
        </div>
        <div className="vote-buttons">
          <button onClick={() => setShowComments(!showComments)} className="vote-btn discuss">
            💬 Discuss
          </button>
          <button onClick={() => onVote(movie._id, 'up')} className="vote-btn upvote">👍 Upvote</button>
          <button onClick={() => onVote(movie._id, 'down')} className="vote-btn downvote">👎 Downvote</button>
        </div>
      </div>
       {showComments && <CommentSection movieId={movie._id} user={user} />}
    </div>
  );
}

export default MovieCard;