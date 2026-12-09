import { useState } from 'react';
import { apiRequest } from '../utils/api';
import { useAuth } from '../context/AuthContext';

const statuses = ['Someday', 'Blooming', 'Bloomed'];

export default function ActionCard({ action, journeyId, onChanged }) {
  const { token } = useAuth();
  const [error, setError] = useState('');

  const path = `/api/journeys/${journeyId}/actions/${action._id}`;

  const changeStatus = async (status) => {
    setError('');
    try {
      await apiRequest(path, { method: 'PUT', body: { status }, token });
      onChanged();
    } catch (err) {
      setError(err.message);
    }
  };

  const remove = async () => {
    setError('');
    try {
      await apiRequest(path, { method: 'DELETE', token });
      onChanged();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <article className="action-card">
      <h4>{action.title}</h4>
      {action.mode && <p className="mode">{action.mode}</p>}
      {action.description && <p>{action.description}</p>}

      <label htmlFor={`status-${action._id}`}>Status</label>
      <select
        id={`status-${action._id}`}
        value={action.status}
        onChange={(e) => changeStatus(e.target.value)}
      >
        {statuses.map((s) => (
          <option key={s} value={s}>{s}</option>
        ))}
      </select>

      <button onClick={remove}>Delete</button>
      {error && <p className="error" role="alert">{error}</p>}
    </article>
  );
}