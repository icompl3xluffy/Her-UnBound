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
);
}