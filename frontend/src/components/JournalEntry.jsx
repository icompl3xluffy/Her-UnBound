import { useState } from 'react';
import { apiRequest } from '../utils/api';
import { useAuth } from '../context/AuthContext';
import formatDate from '../utils/formatDate';
import JournalForm from './JournalForm';

export default function JournalEntry({ entry, onChanged }) {
  const { token } = useAuth();
  const [mode, setMode] = useState(null); // null = closed, 'read' = reading, 'edit' = editing

  const remove = async () => {
    await apiRequest(`/api/journal/${entry._id}`, { method: 'DELETE', token });
    onChanged();
  };

  return (
    <>
      {/* the small card: always a short preview */}
      <article className="entry">
        <h3>{entry.caption}</h3>
        <small>{formatDate(entry.createdAt)} · {entry.category}</small>
        <p className="entry-text preview">{entry.content}</p>

        <div className="entry-actions">
          <button onClick={() => setMode('read')}>Read</button>
          <button onClick={() => setMode('edit')}>Edit</button>
          <button onClick={remove}>Delete</button>
        </div>
      </article>

      {/* the big box that opens over the page (click outside it to close) */}
      {mode && (
        <div className="modal-backdrop" onClick={() => setMode(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setMode(null)}>Close</button>

            {mode === 'read' ? (
              <>
                <h2>{entry.caption}</h2>
                <small>{formatDate(entry.createdAt)} · {entry.category}</small>
                <p className="entry-text full">{entry.content}</p>
              </>
            ) : (
              <JournalForm
                entry={entry}
                onSaved={() => {
                  setMode(null); // close the box
                  onChanged();   // reload the list
                }}
              />
            )}
          </div>
        </div>
      )}
    </>
  );
}