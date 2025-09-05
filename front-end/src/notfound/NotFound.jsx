// components/errors/NotFound.jsx
import { Link } from "react-router-dom";
import "./NotFound.css";

const NotFound = () => {
  return (
    <div className="not-found-container">
      <div className="not-found-content">
        {/* Airplane Lost Illustration */}
        <div className="illustration">
          <span className="plane">✈️</span>
          <span className="cloud cloud-1">☁️</span>
          <span className="cloud cloud-2">☁️</span>
          <span className="cloud cloud-3">☁️</span>
        </div>

        <h1 className="error-code">404</h1>
        <h2 className="error-title">Oops! Your Flight Wasn't Found</h2>
        <p className="error-message">
          The page you're looking for is lost in the clouds. 
          Don’t worry — even the best pilots take a wrong turn sometimes.
        </p>

        <div className="cta-section">
          <Link to="/" className="btn btn-primary">
            🏠 Back to Home
          </Link>
          <Link to="/flights" className="btn btn-secondary">
            ✈️ View Available Flights
          </Link>
        </div>

        <footer className="not-found-footer">
          Need help? <Link to="/contact">Contact Support</Link>
        </footer>
      </div>
    </div>
  );
};

export default NotFound;