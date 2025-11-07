import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Hero.css';

const Hero = () => {
  const [scrollY, setScrollY] = useState(0);
  const [destination, setDestination] = useState('');
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [travelers, setTravelers] = useState(1);
  const [showTravelers, setShowTravelers] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearch = () => {
    navigate('/trips');
  };

  const getTodayDate = () => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  };

  return (
    <section className="hero">
      <div className="hero-content" style={{ transform: `translateY(${scrollY * 0.5}px)` }}>
        <h1 className="hero-title">
          Discover Your Next
          <span className="hero-highlight"> Adventure</span>
        </h1>
        <p className="hero-subtitle">
          Curated travel experiences for the modern explorer
        </p>

        <div className="booking-card">
          <div className="booking-inputs">
            <div className="input-group">
              <label className="input-label">Destination</label>
              <input
                type="text"
                placeholder="Where to?"
                className="booking-input"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
              />
            </div>

            <div className="input-group">
              <label className="input-label">Check-in</label>
              <input
                type="date"
                className="booking-input date-input"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                min={getTodayDate()}
              />
            </div>

            <div className="input-group">
              <label className="input-label">Check-out</label>
              <input
                type="date"
                className="booking-input date-input"
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                min={checkIn || getTodayDate()}
              />
            </div>

            <div className="input-group">
              <label className="input-label">Travelers</label>
              <div className="travelers-selector">
                <button
                  className="travelers-btn"
                  onClick={() => setShowTravelers(!showTravelers)}
                >
                  {travelers} {travelers === 1 ? 'Guest' : 'Guests'}
                </button>
                {showTravelers && (
                  <div className="travelers-dropdown">
                    <div className="travelers-control">
                      <span>Travelers</span>
                      <div className="counter">
                        <button
                          onClick={() => setTravelers(Math.max(1, travelers - 1))}
                          className="counter-btn"
                        >
                          -
                        </button>
                        <span className="counter-value">{travelers}</span>
                        <button
                          onClick={() => setTravelers(Math.min(10, travelers + 1))}
                          className="counter-btn"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          <button className="search-btn" onClick={handleSearch}>
            Search Trips
          </button>
        </div>
      </div>
      <div className="scroll-indicator">
        <div className="scroll-line"></div>
      </div>
    </section>
  );
};

export default Hero;
