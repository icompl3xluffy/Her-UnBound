import { useState, useEffect } from 'react';
import { apiRequest } from '../utils/api';
import { useAuth } from '../context/AuthContext';

// quotes and tiny actions for each mood (the key is saved as the action's "mode")
const content = {
  Cloud: {
    quotes: ['Soft days count too.', 'You are allowed to move slowly.', 'Rest is part of becoming.'],
    actions: ['Take one slow breath.', 'Drink a glass of water.', 'Put one thing away.'],
  },
  DayDream: {
    quotes: ['Your imagination is a map. Follow it.', 'Dream it softly, then take one step.', 'Big dreams start as small whispers.'],
    actions: ['Capture one idea.', "Write down a 'what if.'", 'Describe your dream day in one sentence.'],
  },
  'Main-Character': {
    quotes: ['This is your story. Write it boldly.', 'You do not need permission to take up space.', 'You are the plot.'],
    actions: ['Spend 5 minutes on one goal.', 'Send one message you have been putting off.', 'Name one boundary you want to practice.'],
  },
  Hermit: {
    quotes: ['Quiet is where you hear yourself.', 'Protecting your peace is a kind of power.', 'Stepping back is not giving up.'],
    actions: ['Make a little room for quiet.', 'Light a candle and sit for a minute.', 'Plan one solo date.'],
  },
};

// when selecting a mood, deppending on what is clicked it gives a random quote
const randomFrom = (list, not) => {
  const options = list.filter((s) => s !== not);
  return options[Math.floor(Math.random() * options.length)];
};

export default function ModePicker({ journeys = [], onSaved }) {
  const { token } = useAuth();
  const [mode, setMode] = useState(''); // which mood is picked
  const [quote, setQuote] = useState(''); // qoute selection for suggestions
  const [action, setAction] = useState(''); //tiny action text on screen right now: Starts empty
  const [custom, setCustom] = useState(''); //her custom tiny action
  const [destination, setDestination] = useState('');//where tiny action should be saved
  const [message, setMessage] = useState('');
  const [saving, setSaving] = useState(false);

  // lets the CSS change the page color by mood
  useEffect(() => {
    if (mode) document.body.dataset.mode = mode.toLowerCase();
    return () => {
      delete document.body.dataset.mode;
    };
  }, [mode]);

  // clicking a mood button: show a new quote and a new tiny action
  const pick = (m) => {
    setMode(m);
    setQuote(randomFrom(content[m].quotes));
    setAction(randomFrom(content[m].actions));
    setMessage('');
  };

  // another option
  const another = () => {
    setQuote(randomFrom(content[mode].quotes, quote));
    setAction(randomFrom(content[mode].actions, action));
    setMessage('');
  };

  // save the tiny action 
  const save = async () => {
    setSaving(true);
    setMessage('');
    try {
      const path = destination ? `/api/journeys/${destination}/actions` : '/api/actions';
      await apiRequest(path, {
        method: 'POST',
        body: { title: custom.trim() || action, mode },
        token,
      });
      setMessage('Saved. Tiny and perfect.');
      setCustom(''); 
      onSaved();
    } catch (err) {
      setMessage(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="mode-picker">
      <h2>How are we feeling today?</h2>

      <div className="mode-buttons">
        {Object.keys(content).map((m) => (
          <button key={m} onClick={() => pick(m)} aria-pressed={mode === m}>
            {m.replace('-', ' ')}
          </button>
        ))}
      </div>

      {/*  shows after mood picked */}
      {mode && (
        <div className="suggestion">
          <p className="quote">“{quote}”</p>
          <p className="tiny-label">Your tiny action</p>
          <p>{action}</p>

          <label htmlFor="custom">Or write your own tiny action</label>
          <input
            id="custom"
            value={custom}
            onChange={(e) => setCustom(e.target.value)}
            placeholder="Something tiny and kind..."
          />

          <label htmlFor="destination">Save it to</label>
          <select id="destination" value={destination} onChange={(e) => setDestination(e.target.value)}>
            <option value="">Just for today</option>
            {journeys.map((j) => (
              <option key={j._id} value={j._id}>{j.name}</option>
            ))}
          </select>

          <button onClick={save} disabled={saving}>{saving ? 'Saving...' : 'Save'}</button>
          <button onClick={another}>Show me another</button>
          {message && <p role="status">{message}</p>}
        </div>
      )}
    </section>
  );
}