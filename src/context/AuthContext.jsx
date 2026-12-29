import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { SESSION_KEY } from '../api/client';

const Ctx = createContext(null);
export const useAuth = () => useContext(Ctx);
export function AuthProvider({ children }) {
  const [session, setSession] = useState(() => JSON.parse(sessionStorage.getItem(SESSION_KEY)));
  const signIn = useCallback((next) => { sessionStorage.setItem(SESSION_KEY, JSON.stringify(next)); setSession(next); }, []);
  const signOut = useCallback(() => { sessionStorage.removeItem(SESSION_KEY); setSession(null); }, []);
  const value = useMemo(() => ({ user: session?.user, signIn, signOut }), [session, signIn, signOut]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
