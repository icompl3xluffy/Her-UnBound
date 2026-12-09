import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  if (!user) return null; // hide when logged out

  return (
    <nav className="sidebar">
      <div className="sidebar-links">
        {/* "end" keeps Home from lighting up on every page */}
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/dream-vault">Dream Vault</NavLink>
        <NavLink to="/soul-pages">Soul Pages</NavLink>
        <NavLink to="/library">Library</NavLink>
        <NavLink to="/self-care">Self Care</NavLink>
        <NavLink to="/bloom">Bloom</NavLink>
      </div>

      <div className="sidebar-user">
        <span>{user.username}</span>
        <button onClick={logout}>Log out</button>
      </div>
    </nav>
  );
}
