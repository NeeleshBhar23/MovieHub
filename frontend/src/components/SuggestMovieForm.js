import React, { useState } from 'react';

function SuggestMovieForm({ onSuggest }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !description) {
      alert('Please fill out both title and description');
      return;
    }
    onSuggest({ title, description });
    setTitle('');
    setDescription('');
  };

  return (
    <form onSubmit={handleSubmit} className="suggest-form">
      <h3>Suggest a New Movie</h3>
      <input
        type="text"
        placeholder="Movie Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <textarea
        placeholder="Short Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <button type="submit">Submit Suggestion</button>
    </form>
  );
}

export default SuggestMovieForm;