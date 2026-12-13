import { useEffect } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { useUser } from '../context/UserContext.jsx';
import './explore.css';

export default function ExploreLayout() {
  const { role } = useUser();
  const portal = role === 'faculty' ? '/#teacher' : '/#student';

  // Only logged-in users can see these pages.
  useEffect(() => {
    if (!role) window.location.replace('/#login');
  }, [role]);
  if (!role) return null;

  return (
    <div className="ex-page">
      <nav className="ex-nav">
        <strong>Campus Flow</strong>
        <NavLink to="/explore/notices">Notices</NavLink>
        <NavLink to="/explore/events">Events</NavLink>
        <a className="ex-back" href={portal}>← Back to portal</a>
      </nav>
      <main className="ex-main">
        <Outlet />
      </main>
    </div>
  );
}
