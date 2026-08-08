import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import Dashboard from './pages/Dashboard.jsx';
import EstimatorPage from './pages/EstimatorPage.jsx';
import History from './pages/History.jsx';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-concrete-50">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/estimate" element={<EstimatorPage />} />
          <Route path="/history" element={<History />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
