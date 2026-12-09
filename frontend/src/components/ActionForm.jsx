import { useState } from 'react';
import { apiRequest } from '../utils/api';
import { useAuth } from '../context/AuthContext';

const modes = ['Cloud', 'DayDream', 'Main-Character', 'Hermit'];

export default function ActionForm({ journeyId, onCreated }) {
  const { token } = useAuth();
  const [title, setTitle] = useState('');
  const [mode, setMode] = useState(modes[0]);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSaving(true);
    try {
      await apiRequest(`/api/journeys/${journeyId}/actions`, {
        method: 'POST',
        body: { title, mode },
        token,
      });
      setTitle('');
      onCreated();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="action-title">Tiny action</label>
      <input id="action-title" value={title} onChange={(e) => setTitle(e.target.value)} required />

      <label htmlFor="action-mode">Mode</label>
      <select id="action-mode" value={mode} onChange={(e) => setMode(e.target.value)}>
        {modes.map((m) => (
          <option key={m} value={m}>{m}</option>
        ))}
      </select>

      {error && <p role="alert">{error}</p>}
      <button type="submit" disabled={saving}>{saving ? 'Adding...' : 'Add action'}</button>
    </form>
  );
}