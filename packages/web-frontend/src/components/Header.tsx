import { Link } from 'react-router-dom';
import { MapPin } from 'lucide-react';

export function Header() {
  return (
    <header className="site-header">
      <div className="header-container">
        <Link to="/" className="header-logo">
          <MapPin size={24} />
          <span>LocalSphere</span>
        </Link>

        <nav className="header-nav">
          <Link to="/explore">Explore</Link>
          <Link to="/for-users">For You</Link>
          <Link to="/pitch">For Business</Link>
        </nav>

        <div className="header-actions">
          <Link to="/join" className="header-button">
            Join Waitlist
          </Link>
        </div>
      </div>
    </header>
  );
}
