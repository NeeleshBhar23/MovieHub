import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import MovieCard from './components/MovieCard'; 
import Login from './components/Login';
import Register from './components/Register';
import setAuthToken from './utils/setAuthToken'; 
import './App.css';
import SuggestMovieForm from './components/SuggestMovieForm';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5001/api';

function App() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  

   // --- NEW Auth State ---
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [user, setUser] = useState(null);
  const [showLogin, setShowLogin] = useState(true);

   // --- Check for token on initial load ---
useEffect(() => {
    const storedToken = localStorage.getItem('token');
    if (storedToken) {
      setToken(storedToken);
      
      setAuthToken(storedToken); 
      
      setUser({ 
        name: localStorage.getItem('userName'),
        role: localStorage.getItem('userRole') 
      });
    }
  }, []);

  const fetchMovies = useCallback(async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_URL}/movies`);
      setMovies(response.data);
    } catch (err) {
      setError('Failed to fetch movies. Is the backend server running?');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchMovies();
  }, [fetchMovies]);

  // --- Function to handle voting ---
  const handleVote = async (movieId, voteType) => {
    try {
      
      await axios.post(`${API_URL}/movies/${movieId}/vote`, {
        vote_type: voteType,
      });
    
      fetchMovies();
    } catch (err) {
      console.error('Failed to cast vote:', err);
      
    }
  };

    // --- NEW Auth Handlers ---
const handleLogin = async (credentials) => {
    const res = await axios.post(`${API_URL}/auth/login`, credentials);
    const { token, userName, userRole} = res.data;
    localStorage.setItem('token', token);
    localStorage.setItem('userName', userName);
    localStorage.setItem('userRole', userRole);
    
    setAuthToken(token); 
    
    setToken(token);
setUser({ name: userName, role: userRole });
  };
  const handleDeleteMovie = async (movieId) => {
    if (window.confirm('Are you sure you want to delete this movie and all its comments?')) {
      try {
        await axios.delete(`${API_URL}/movies/${movieId}`);
        fetchMovies(); 
      } catch (err) {
        console.error('Failed to delete movie', err);
        alert('Error: Could not delete movie.');
      }
    }
  };

  const handleRegister = async (userData) => {
    await axios.post(`${API_URL}/auth/register`, userData);
    
  };

   const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userName');
    setAuthToken(null);
    setToken(null);
    setUser(null);
  };

  const handleSuggestMovie = async (movieData) => {
    try {
      await axios.post(`${API_URL}/movies`, movieData);
      fetchMovies();
    } catch (err) {
      console.error('Failed to suggest movie:', err);
      alert('Error: Could not suggest movie.');
    }
  };

   // --- Conditional Rendering ---
  if (!token) {
    return (
      <div className="app-container auth-container">
        {showLogin ? (
          <>
            <Login onLogin={handleLogin} />
            <p>
              Don't have an account?{' '}
              <button className="link-btn" onClick={() => setShowLogin(false)}>
                Register
              </button>
            </p>
          </>
        ) : (
          <>
            <Register onRegister={handleRegister} onSwitchToLogin={() => setShowLogin(true)} />
            <p>
              Already have an account?{' '}
              <button className="link-btn" onClick={() => setShowLogin(true)}>
                Login
              </button>
            </p>
          </>
        )}
      </div>
    );
  }

  return (
    <div className="app-container">
      <header >
        <h1>MovieHub</h1>
        <p>Recommend, Vote, and Discuss Your Favorite Films</p>
        <div className="user-info">
          <span>Welcome, {user?.name}!</span>
          <button onClick={handleLogout} className="logout-btn">Logout</button>
        </div>
        <p>Want to Suggest a Movie? Scroll Down ⬇️</p>
      </header>
      
      

      <main>
        {loading && <p>Loading movies...</p>}
        {error && <p style={{ color: 'red' }}>{error}</p>}
        <div className="movie-list">
          {movies.map((movie) => (
        <MovieCard 
          key={movie._id} 
          movie={movie} 
          onVote={handleVote}
          user={user} 
          onDelete={handleDeleteMovie}
        />
      ))}
        </div>
      </main>
      <SuggestMovieForm onSuggest={handleSuggestMovie} />
    </div>
  );
}

export default App;