import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import HomePage from './pages/HomePage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import FacultyDashboard from './pages/FacultyDashboard.jsx';
import LearnerDashboard from './pages/LearnerDashboard.jsx';
import CampusPulse from './components/CampusPulse.jsx';
import ExploreLayout from './explore/ExploreLayout.jsx';
import Notices from './explore/Notices.jsx';
import Events from './explore/Events.jsx';
import { UserProvider, useUser } from './context/UserContext.jsx';

// The main portal: home, login, student and teacher dashboards.
function Portal() {
  const { setRole } = useUser();

  useEffect(() => {
    const syncRole = () => {
      const hash = window.location.hash;
      setRole(hash === '#student' ? 'learner' : hash === '#teacher' ? 'faculty' : null);
    };
    const script = document.createElement('script');
    script.src = '/campus-flow-legacy.js';
    script.onload = () => {
      syncRole();
      window.addEventListener('hashchange', syncRole);
    };
    document.body.appendChild(script);
    return () => {
      window.removeEventListener('hashchange', syncRole);
      window.dispatchEvent(new Event('campusflow:cleanup'));
      script.remove();
    };
  }, [setRole]);

  return (
    <main className="campus-flow-app">
      <HomePage />
      <LoginPage />
      <FacultyDashboard />
      <LearnerDashboard />
      <CampusPulse />
    </main>
  );
}

export default function App() {
  return (
    <UserProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Portal />} />
          <Route path="/explore" element={<ExploreLayout />}>
            <Route index element={<Navigate to="notices" replace />} />
            <Route path="notices" element={<Notices />} />
            <Route path="events" element={<Events />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </UserProvider>
  );
}
