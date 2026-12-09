import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import useFetch from '../hooks/useFetch';
import { apiRequest } from '../utils/api';
import { useAuth } from '../context/AuthContext';
import JourneyForm from '../components/JourneyForm';
import ActionForm from '../components/ActionForm';
import ActionCard from '../components/ActionCard';

const statuses = ['Someday', 'Blooming', 'Bloomed'];

export default function JourneyDetails() {
  const { id } = useParams();
  const { token } = useAuth();
  const navigate = useNavigate();
  const [editing, setEditing] = useState(false);

  const journey = useFetch(`/api/journeys/${id}`);
  const actions = useFetch(`/api/journeys/${id}/actions`);

  const deleteJourney = async () => {
    await apiRequest(`/api/journeys/${id}`, { method: 'DELETE', token });
    navigate('/dream-vault');
  };

  if (journey.loading) return <p>Loading...</p>;
  if (journey.error) return <p role="alert">{journey.error}</p>;
  if (!journey.data) return null;

  return (
    <main>
      <Link to="/dream-vault">← Back to Dream Vault</Link>

      <h1>{journey.data.name}</h1>
      <p>{journey.data.category}</p>
      {journey.data.description && <p>{journey.data.description}</p>}

      <button onClick={() => setEditing(!editing)}>
        {editing ? 'Cancel' : 'Edit this Journey'}
      </button>
      <button onClick={deleteJourney}>Delete this Journey</button>

      {editing && (
        <JourneyForm
          journey={journey.data}
          onCreated={() => {
            journey.refetch();
            setEditing(false);
          }}
        />
      )}

      <h2>Add a tiny action</h2>
      <ActionForm journeyId={id} onCreated={actions.refetch} />

      {actions.loading && <p>Loading...</p>}
      {actions.error && <p role="alert">{actions.error}</p>}
      {actions.data?.length === 0 && <p>No tiny actions yet. Add your first one.</p>}

      <div className="columns">
        {statuses.map((status) => (
          <section key={status}>
            <h3>{status}</h3>
            {actions.data
              ?.filter((a) => a.status === status)
              .map((a) => (
                <ActionCard key={a._id} action={a} journeyId={id} onChanged={actions.refetch} />
              ))}
          </section>
        ))}
      </div>
    </main>
  );
}