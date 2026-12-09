// remembers WHO is logged it

import { createContext, useContext, useState, useEffect } from 'react';
import { API_URL } from '../utils/api';

// holds login info
const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null); //token : proof she logged in 
  const [loading, setLoading] = useState(true);


  // On page load, restore the saved login
  useEffect(() => {
    try {
      const savedToken = localStorage.getItem('token');
      const savedUser = localStorage.getItem('user');
      if (savedToken && savedUser) {
        setToken(savedToken);
        setUser(JSON.parse(savedUser));
      }
    } catch {
      // storage blocked, so start logged out
    }
    setLoading(false);
  }, []);




 //Saves a login in memory & browser (page refresh does not log her out)
  const saveSession = (data) => {
    setToken(data.token);
    setUser(data.user);
    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(data.user));
  };



// helper for login and registering 
//sends the form info to the backend, then saves the reply
// (the token and user)
  const authRequest = async (path, body) => {
    const res = await fetch(`${API_URL}/api/users/${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Something went wrong.');
    saveSession(data);
  };


  
  const login = (email, password) => authRequest('login', { email, password });

  
  const register = (username, email, password) =>
    authRequest('register', { username, email, password });

  // Log out:foget everything in memory and in browser
  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);