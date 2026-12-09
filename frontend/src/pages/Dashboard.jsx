import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import useFetch from '../hooks/useFetch';
import JourneyCard from '../components/JourneyCard';
import JourneyForm from '../components/JourneyForm'

export default function Dashboard() {
  const { user, logout } = useAuth();
  const { data: journeys, loading, error, refetch } = useFetch('/api/journeys');
  const [showForm, setShowForm] = useState(false);

  return (
    <main className="dashboard">
      <header>
        <h1>Welcome back, {user.username}</h1>
        <button onClick={logout}>Log out</button>
      </header>

      <section>
        <h2>Your Journeys</h2>
        <button onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Close' : '+ Start a Journey'}
        </button>

        {showForm && (
          <JourneyForm
            onCreated={() => {
              refetch();
              setShowForm(false);
            }}
          />
        )}

        {loading && <p>Gathering your journeys...</p>}
        {error && <p className="error" role="alert">{error}</p>}
        {!loading && !error && journeys?.length === 0 && (
          <p>No journeys yet. Start your first one when you're ready.</p>
        )}

        <div className="journey-grid">
          {journeys?.map((j) => (
            <JourneyCard key={j._id} journey={j} />
          ))}
        </div>
      </section>
    </main>
  );
}
