import { useState } from 'react';
import { apiRequest } from '../utils/api';
import { useAuth } from '../context/AuthContext';
import { journalCategories } from '../utils/categories';

export default function JournalForm({ entry, onSaved }) {
  const { token } = useAuth();
  const editing = Boolean(entry); // true = edit, false = new entry

  const [caption, setCaption] = useState(entry?.caption || '');
  const [content, setContent] = useState(entry?.content || '');
  const [category, setCategory] = useState(entry?.category || journalCategories[0]);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const handleSubmit =async(e)=>{
    e.preventDefault();
    setError("")
    setSaving(true);
    try {
        await apiRequest(editing ? `/api/journal/${entry._id}`: '/api/journal',{
            method: editing ?'PUT' : 'POST',
            body:{caption, content, category},
            token
        });
         if (!editing) {
            setCaption ('')
            setContent ('')
         }
         onSaved();
    }
    catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };
    return(
        <form onSubmit={handleSubmit}>
            <label htmlFor="caption">Name Your Entry </label>
            <input id ="caption" value ={caption} onChange={(e) => 
                setCaption(e.target.value)} maxLength={100} required />

            <label htmlFor="j-category">Category</label>
            <select id="j-category" value={category} onChange={(e) => setCategory(e.target.value)}>
                {journalCategories.map((c) => (
                <option key={c} value={c}>{c}</option>
            ))}
            </select>

            <label htmlFor="content">Pour your heart out</label>
            <textarea id="content" value={content} onChange={(e) => 
                setContent(e.target.value)} maxLength={7000} required />
            {error && <p role="alert">{error}</p>}
             <button type="submit" disabled={saving}>
                {saving ? 'Saving...' : editing ? 'Save changes' : 'Save entry'}</button>

        </form>
    );
    }