import { apiRequest } from '../utils/api';
import { useAuth } from '../context/AuthContext';

const statuses = ['Someday', 'Blooming', 'Bloomed'];

export default function ActionCard({ action, journeyId, onChanged }) {
  const { token } = useAuth();

  const path = journeyId
    ? `/api/journeys/${journeyId}/actions/${action._id}`
    : `/api/actions/${action._id}`;

  const changeStatus = async (status) => {
    await apiRequest(path, { method: 'PUT', body: { status }, token });
    onChanged();
  };

  const remove = async () => {
    await apiRequest(path, { method: 'DELETE', token });
    onChanged();
  };

  return (
    <div className="action-card">
      <h4>{action.title}</h4>
      {action.mode && <small>{action.mode}</small>}

      <div>
        {statuses
          .filter((s) => s !== action.status)
          .map((s) => (
            <button key={s} onClick={() => changeStatus(s)}>
              Move to {s}
            </button>
          ))}
        <button onClick={remove}>Delete</button>
      </div>
    </div>
  );
}