import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { Header } from '../components/Header';
import { LandingPage } from '../pages/LandingPage';
import { ExplorePage } from '../pages/ExplorePage';
import { PitchPage } from '../pages/PitchPage';
import { ForUsersPage } from '../pages/ForUsersPage';
import { JoinPage } from '../pages/JoinPage';
import { HappyHourPage } from '../pages/HappyHourPage';
import { HomeBusinessPage } from '../pages/HomeBusinessPage';
import { KidsPreneurPage } from '../pages/KidsPreneurPage';
import { GarageSalesPage } from '../pages/GarageSalesPage';
import { CreatePage } from '../pages/CreatePage';
import '../styles/App.css';

function AppContent() {
  const location = useLocation();
  const message = location.state?.message;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="app">
      <Header />
      {message && (
        <div className="success-message">
          {message}
        </div>
      )}
      
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/explore" element={<ExplorePage />} />
        <Route path="/pitch" element={<PitchPage />} />
        <Route path="/for-users" element={<ForUsersPage />} />
        <Route path="/join" element={<JoinPage />} />
        <Route path="/happy-hour" element={<HappyHourPage />} />
        <Route path="/home-business" element={<HomeBusinessPage />} />
        <Route path="/kids-preneur" element={<KidsPreneurPage />} />
        <Route path="/garage-sales" element={<GarageSalesPage />} />
        <Route path="/create" element={<CreatePage />} />
      </Routes>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}