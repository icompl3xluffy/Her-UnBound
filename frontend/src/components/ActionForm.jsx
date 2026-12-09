import { useState } from 'react';
import { apiRequest } from '../utils/api';
import { useAuth } from '../context/AuthContext';

const modes = ['Cloud', 'DayDream', 'Main-Character', 'Hermit'];

export default function ActionForm({ journeyId, onCreated }) {
  const { token } = useAuth();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [mode, setMode] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSaving(true);
    try {
      await apiRequest(`/api/journeys/${journeyId}/actions`, {
        method: 'POST',
        body: { title, description, mode: mode || undefined },
        token,
      });
      setTitle('');
      setDescription('');
      setMode('');
      onCreated();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <form className="action-form" onSubmit={handleSubmit}>
      <label htmlFor="action-title">Tiny Action</label>
      <input
        id="action-title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />

      <label htmlFor="action-description">Details (optional)</label>
      <textarea
        id="action-description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <label htmlFor="action-mode">Mode (optional)</label>
      <select id="action-mode" value={mode} onChange={(e) => setMode(e.target.value)}>
        <option value="">No mode</option>
        {modes.map((m) => (
          <option key={m} value={m}>{m}</option>
        ))}
      </select>

      {error && <p className="error" role="alert">{error}</p>}

      <button type="submit" disabled={saving}>
        {saving ? 'Saving...' : 'Add action'}
      </button>
    </form>
  );
}