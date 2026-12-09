import { useState } from 'react';
import useFetch from '../hooks/useFetch';
import JournalForm from '../components/JournalForm';
import JournalEntry from '../components/JournalEntry';
import { journalCategories } from '../utils/categories';

export default function SoulPages() {
  const entries = useFetch('/api/journal');
  const [showForm, setShowForm] = useState(false); // is the new-entry form open?
  const [filter, setFilter] = useState(''); // '' = show all categories

  // filter by category, then newest first
  const shown = entries.data
    ?.filter((e) => !filter || e.category === filter)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  return (
    <main className="soul-page">
      <h2>Soul Pages</h2>
      {/* TODO: write your own description */}
      <p>A private place for your thoughts, feelings, and becoming.</p>

      <button onClick={() => setShowForm(!showForm)}>
        {showForm ? 'Close' : 'Pour your heart out'}
      </button>

      {showForm && (
        <JournalForm
          onSaved={() => {
            entries.refetch();
            setShowForm(false);
          }}
        />
      )}

      <label htmlFor="filter">Show</label>
      <select id="filter" value={filter} onChange={(e) => setFilter(e.target.value)}>
        <option value="">All categories</option>
        {journalCategories.map((c) => (
          <option key={c} value={c}>{c}</option>
        ))}
      </select>

      {entries.loading && <p>Loading...</p>}
      {entries.error && <p role="alert">{entries.error}</p>}
      {shown?.length === 0 && <p>No entries yet. Pour your heart out.</p>}

      {shown?.map((entry) => (
        <JournalEntry key={entry._id} entry={entry} onChanged={entries.refetch} />
      ))}
    </main>
  );
}