import { useEffect, useState } from 'react';

export default function Notices() {
  const [notices, setNotices] = useState([]);
  const [search, setSearch] = useState('');
  const [message, setMessage] = useState('Loading...');

  // Load the notices once, when the page opens.
  useEffect(() => {
    fetch('/notices.json')
      .then((res) => res.json())
      .then((data) => {
        setNotices(data);
        setMessage('');
      })
      .catch(() => setMessage('Could not load notices.'));
  }, []);

  const results = notices.filter((n) => n.title.toLowerCase().includes(search.toLowerCase()));

  return (
    <>
      <h1>Notices</h1>
      <input placeholder="Search notices..." value={search} onChange={(e) => setSearch(e.target.value)} />
      {message && <p>{message}</p>}
      {!message && results.length === 0 && <p>No notices found.</p>}
      {results.map((n) => (
        <article className="ex-card" key={n.id}>
          <h3>{n.title}</h3>
          <p>{n.text}</p>
          <small>{n.from}</small>
        </article>
      ))}
    </>
  );
}
