import { useState } from 'react';
import { apiRequest } from '../utils/api';
import { useAuth } from '../context/AuthContext';
import Categories from '../utils/categories';

export default function JourneyForm({journey, onCreated}) {
  const { token } = useAuth();
  const editing = Boolean(journey);
  const [name, setName] = useState(journey?.name ||'');
  const [description, setDescription] = useState(journey?.description || '');
  const [category, setCategory] = useState(journey?.category || Categories[0]);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const handleSubmit =async (e) =>{
    e.preventDefault();
    setError('');
    setSaving(true);
    try{
        await apiRequest('api/journeys',{
            methos: 'POST',
            body:{name , description, category},
            token,
        });
        setName('');
        setDescription('');
        onCreated() 
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <form className="journey-form" onSubmit={handleSubmit}>
      <label htmlFor="journey-name">Name</label>
      <input
        id="journey-name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />

      <label htmlFor="journey-description">Description</label>
      <textarea
        id="journey-description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <label htmlFor="journey-category">Category</label>
      <select
        id="journey-category"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        {Categories.map((c) => (
          <option key={c} value={c}>{c}</option>
        ))}
      </select>

      {error && <p className="error" role="alert">{error}</p>}

      <button type="submit" disabled={saving}>
        {saving ? 'Saving...' : 'Start this Journey'}
      </button>
    </form>
  );


  }


