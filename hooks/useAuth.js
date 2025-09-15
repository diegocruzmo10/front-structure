import { useState } from 'react';
import { login } from '../services/authService';

const useAuth = () => {
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const authenticate = async (username, password) => {
    setLoading(true);
    setError(null);

    console.log('Authenticating user...');
    console.log(username, password);

    try {
      const token = await login(username, password);
      setToken(token);
      localStorage.setItem('token', token); 
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return { token, authenticate, loading, error };
};

export default useAuth;
