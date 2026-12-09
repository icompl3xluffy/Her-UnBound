import { useState } from 'react';
import { apiRequest } from '../utils/api';
import { useAuth } from '../context/AuthContext';
import Categories from '../utils/categories';

export default function JourneyForm({ journey, onCreated }) {
  const { token } = useAuth();
  const editing = Boolean(journey); // true = edit, false = create

  const [name, setName] = useState(journey?.name || '');
  const [description, setDescription] = useState(journey?.description || '');
  const [category, setCategory] = useState(journey?.category || Categories[0]);
  const [status, setStatus] = useState(journey?.status || 'Someday');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSaving(true);
    try {
      await apiRequest(editing ? `/api/journeys/${journey._id}` : '/api/journeys', {
        method: editing ? 'PUT' : 'POST',
        body: { name, description, category, ...(editing && { status }) },
        token,
      });
      if (!editing) {
        setName('');
        setDescription('');
      }
      onCreated();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="name">Name</label>
      <input id="name" value={name} onChange={(e) => setName(e.target.value)} required />

      <label htmlFor="description">Description</label>
      <textarea id="description" value={description} onChange={(e) => setDescription(e.target.value)} />

      <label htmlFor="category">Category</label>
      <select id="category" value={category} onChange={(e) => setCategory(e.target.value)}>
        {Categories.map((c) => (
          <option key={c} value={c}>{c}</option>
        ))}
      </select>
      {editing && (
      <>
        <label htmlFor="status">Status</label>
        <select id="status" value={status} onChange={(e) => setStatus(e.target.value)}>
          {['Someday', 'Blooming', 'Bloomed'].map((s) => (
            <option key={s} value={s}>{s}</option>
            ))}
        </select>
      </>
    )}

      {error && <p role="alert">{error}</p>}
      <button type="submit" disabled={saving}>
        {saving ? 'Saving...' : editing ? 'Save changes' : 'Start this Journey'}
      </button>
    </form>
  );
}