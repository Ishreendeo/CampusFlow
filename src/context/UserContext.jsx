import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const UserContext = createContext(null);
const SESSION_KEY = 'cf-session-role';

// Remembers the signed-in role for the tab so the /explore pages (separate URL) can protect their routes.
function storedRole() {
  if (typeof window === 'undefined' || !window.location.pathname.startsWith('/explore')) return null;
  try { return sessionStorage.getItem(SESSION_KEY); } catch { return null; }
}

export function UserProvider({ children }) {
  const [role, setRole] = useState(() => roleFromHash() ?? storedRole());
  function roleFromHash() {
    if (typeof window === 'undefined') return null;
    if (window.location.hash === '#student') return 'learner';
    if (window.location.hash === '#teacher') return 'faculty';
    return null;
  }
  useEffect(() => {
    try { if (role) sessionStorage.setItem(SESSION_KEY, role); else sessionStorage.removeItem(SESSION_KEY); } catch { /* ignore */ }
  }, [role]);
  const value = useMemo(() => ({ role, setRole }), [role]);
  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
}
export function useUser() { return useContext(UserContext); }
