import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  if (!user) return null;

  return (
    <nav className="navbar">
      <span className="brand">HER, UNBOUND.</span>
      <NavLink to="/">Home</NavLink>
      <NavLink to="/journal">Journal</NavLink>
      <span>{user.username}</span>
      <button onClick={logout}>Log out</button>
    </nav>
  );
}