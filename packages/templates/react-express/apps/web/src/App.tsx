import { Routes, Route } from 'react-router-dom';
import { HomePage } from './pages/HomePage';

export default function App() {
  return (
    <div className="layout">
      <header className="header">Vibe</header>
      <main className="main">
        <Routes>
          <Route path="/" element={<HomePage />} />
        </Routes>
      </main>
      <style>{`
        .layout { min-height: 100vh; font-family: system-ui, sans-serif; }
        .header { padding: 1rem 1.5rem; background: #1a1a2e; color: #fff; font-weight: 600; }
        .main { padding: 2rem 1.5rem; max-width: 48rem; }
      `}</style>
    </div>
  );
}
