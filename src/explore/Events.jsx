import { useState } from 'react';

const EVENTS = ['Tech Fest', 'Hackathon', 'Placement Orientation', 'Sports Meet'];
const EMPTY = { name: '', rollNo: '', event: '' };

export default function Events() {
  const [form, setForm] = useState(EMPTY);
  const [list, setList] = useState(() => JSON.parse(localStorage.getItem('cf-events') || '[]'));
  const [error, setError] = useState('');

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const save = (newList) => {
    setList(newList);
    localStorage.setItem('cf-events', JSON.stringify(newList));
  };

  const submit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.rollNo.trim() || !form.event) {
      setError('Please fill all fields.');
      return;
    }
    save([...list, { ...form, id: Date.now() }]);
    setForm(EMPTY);
    setError('');
  };

  return (
    <>
      <h1>Event registration</h1>
      <form className="ex-card" onSubmit={submit}>
        <input name="name" placeholder="Your name" aria-label="Your name" value={form.name} onChange={change} />
        <input name="rollNo" placeholder="Roll number" aria-label="Roll number" value={form.rollNo} onChange={change} />
        <select name="event" aria-label="Event" value={form.event} onChange={change}>
          <option value="">Select event</option>
          {EVENTS.map((ev) => <option key={ev}>{ev}</option>)}
        </select>
        {error && <p className="ex-error">{error}</p>}
        <button>Register</button>
      </form>

      <h2>My registrations</h2>
      {list.length === 0 && <p>No registrations yet.</p>}
      {list.map((r) => (
        <div className="ex-card" key={r.id}>
          <p><strong>{r.event}</strong> – {r.name} ({r.rollNo})</p>
          <button onClick={() => save(list.filter((x) => x.id !== r.id))}>Cancel</button>
        </div>
      ))}
    </>
  );
}
