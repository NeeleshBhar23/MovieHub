import axios from 'axios';

const setAuthToken = token => {
  if (token) {
    // Apply the token to every request if logged in
    axios.defaults.headers.common['x-auth-token'] = token;
  } else {
    // Delete the auth header if not logged in
    delete axios.defaults.headers.common['x-auth-token'];
  }
};

export default setAuthToken;