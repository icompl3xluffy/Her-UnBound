import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  if (!user) return null;

  return (
    <nav className="sidebar">
      <div className="sidebar-links">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/journal">Journal</NavLink>
      </div>

      <div className="sidebar-user">
        <span>{user.username}</span>
        <button onClick={logout}>Log out</button>
      </div>
    </nav>
  );
}
