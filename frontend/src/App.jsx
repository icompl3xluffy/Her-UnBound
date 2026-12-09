import { Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Home from './pages/Home';
import About from './pages/About';
import DreamVault from './pages/DreamVault';
import ProtectedRoute from './components/ProtectedRoute';
import { useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import SoulPages from './pages/SoulPages';
import JourneyDetails from './pages/JourneyDetails';
import './App.css';

export default function App() {
  const { user } = useAuth();
  return (
    <div className={user ? 'app-layout' : ''}>
    <Navbar />
    <div className="content">
      {user && (
        <header className="hero">
          <h1>HER ~ UNBOUND<span>.</span></h1>
          <p>A softer kind of becoming.</p>
        </header>
      )}
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/journeys/:id" element={<ProtectedRoute><JourneyDetails /></ProtectedRoute>} />
        {/* Home: the landing page with the 3 boxes */}
        <Route path="/" element={<ProtectedRoute><Home /></ProtectedRoute>} />
        <Route path="/about" element={<ProtectedRoute><About /></ProtectedRoute>} />
        <Route path="/dream-vault" element={<ProtectedRoute><DreamVault /></ProtectedRoute>} />
        <Route path="/soul-pages" element={<ProtectedRoute><SoulPages /></ProtectedRoute>} />
      </Routes>
    </div>
  </div>
  );
}
