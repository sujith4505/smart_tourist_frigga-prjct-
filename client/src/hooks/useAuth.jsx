import { createContext, useContext, useState, useEffect } from 'react'; import api from '../services/api';
const Ctx = createContext();
export const useAuth = () => useContext(Ctx);
export function AuthProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem('token')); const [user, setUser] = useState(null);
  useEffect(() => { if (token) api.get('/me').then(r => setUser(r.data)).catch(() => {}); else setUser(null); }, [token]);
  const login = (t, u) => { localStorage.setItem('token', t); setToken(t); setUser(u); };
  const logout = () => { localStorage.removeItem('token'); setToken(null); };
  return <Ctx.Provider value={{ token, user, setUser, login, logout }}>{children}</Ctx.Provider>;
}
