import axios from 'axios';

const API_BASE_URL = 'http://localhost:5281/api';
// Note: Depending on the environment, it might be 5001 or 7xxx. 
// We'll use 5000 as a placeholder, but in production, this would be an env var.

const client = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export default client;
