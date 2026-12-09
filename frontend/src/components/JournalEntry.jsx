import { useState } from 'react';
import { apiRequest } from '../utils/api';
import { useAuth } from '../context/AuthContext';
import formatDate from '../utils/formatDate';
import JournalForm from './JournalForm';

export default function JournalEntry({ entry, onChanged }) {
  const { token } = useAuth();
  const [editing, setEditing] = useState(false); // is the edit form open?

  const remove = async () => {
    await apiRequest(`/api/journal/${entry._id}`, { method: 'DELETE', token });
    onChanged();
  };

  return (
    <article className="entry">
      <h3>{entry.caption}</h3>
      <small>{formatDate(entry.createdAt)} · {entry.category}</small>
      <p>{entry.content}</p>

      <button onClick={() => setEditing(!editing)}>{editing ? 'Cancel' : 'Edit'}</button>
      <button onClick={remove}>Delete</button>

      {editing && (
        <JournalForm
          entry={entry}
          onSaved={() => {
            setEditing(false);
            onChanged();
          }}
        />
      )}
    </article>
  );
}