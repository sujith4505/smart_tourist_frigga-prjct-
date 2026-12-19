import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './hooks/useAuth.jsx';
import Header from './components/Header.jsx';
import ParticleBg from './components/ParticleBg.jsx';
import Login from './pages/Login.jsx';
import Dashboard from './pages/Dashboard.jsx';

const Protected = ({ children }) => {
  const { token } = useAuth();
  return token ? children : <Navigate to="/login" replace />;
};

export default function App() {
  return (
    <>
      <ParticleBg />
      <div className="shell">
        <Header />
        <main>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/" element={<Protected><Dashboard /></Protected>} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <footer>
          <p>© 2026 Tourist Safety App</p>
          <p>Government of India • Made by Sujith <span style={{ color: '#ec4899' }}>♥</span> for travelers</p>
        </footer>
      </div>
    </>
  );
}
