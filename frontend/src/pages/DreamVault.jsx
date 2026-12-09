import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import useFetch from '../hooks/useFetch';
import ModePicker from '../components/ModePicker';
import JourneyForm from '../components/JourneyForm';
import JourneyCard from '../components/JourneyCard';
import ActionCard from '../components/ActionCard';

export default function DreamVault() {
  const { user } = useAuth();
  const journeys = useFetch('/api/journeys'); 
  const today = useFetch('/api/actions'); 
  const [showForm, setShowForm] = useState(false); 

  return (
    <main className="vault-page">
      <h2 className="vault-welcome">Welcome to your Becoming, {user.username}.</h2>

      
      <ModePicker journeys={journeys.data || []} onSaved={today.refetch} />

      {/* ---- Soft Power Moves (your Journeys) ---- */}
      <section className="power-moves">
        <h2>Soft Power Moves</h2>
        <button onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Close' : 'Add a power move'}
        </button>

        {/* the form only shows when the button is clicked */}
        {showForm && (
          <JourneyForm
            onCreated={() => {
              journeys.refetch();
              setShowForm(false); 
            }}
          />
        )}

        {journeys.loading && <p>Loading...</p>}
        {journeys.error && <p role="alert">{journeys.error}</p>}
        {journeys.data?.length === 0 && <p>No power moves yet. Add your first one.</p>}

        <div className="journey-grid">
          {journeys.data?.map((j) => (
            <JourneyCard key={j._id} journey={j} />
          ))}
        </div>
      </section>

      {/* ---- (standalone tiny actions) ---- */}
      <section>
        <h2>Just for today</h2>
        {today.data?.length === 0 && <p>Nothing here yet. Pick a mood above.</p>}
        {today.data?.map((a) => (
          <ActionCard key={a._id} action={a} onChanged={today.refetch} />
        ))}
      </section>
    </main>
  );
}