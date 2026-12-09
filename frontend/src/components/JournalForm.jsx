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
    e.preventdefault()
    setError("")
    setSaving(true);
    try {
        await apiRequest(editing ? `/api/journal/$entry._id}`: '/api/journal',{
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
