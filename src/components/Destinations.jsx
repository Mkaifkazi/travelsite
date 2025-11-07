import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Destinations.css';

const destinations = [
  {
    id: 1,
    title: 'Santorini',
    country: 'Greece',
    description: 'Whitewashed buildings and stunning sunsets',
    image: '🏛️',
    tripId: 1
  },
  {
    id: 2,
    title: 'Tokyo',
    country: 'Japan',
    description: 'Where tradition meets innovation',
    image: '🗼',
    tripId: 2
  },
  {
    id: 3,
    title: 'Bali',
    country: 'Indonesia',
    description: 'Tropical paradise with rich culture',
    image: '🌴',
    tripId: 3
  },
  {
    id: 4,
    title: 'Iceland',
    country: 'Nordic',
    description: 'Northern lights and dramatic landscapes',
    image: '❄️',
    tripId: 4
  },
  {
    id: 5,
    title: 'Morocco',
    country: 'Africa',
    description: 'Ancient markets and desert adventures',
    image: '🕌',
    tripId: 5
  },
  {
    id: 6,
    title: 'New Zealand',
    country: 'Oceania',
    description: 'Mountains, fjords and pristine nature',
    image: '🏔️',
    tripId: 6
  }
];

const Destinations = () => {
  const [hoveredId, setHoveredId] = useState(null);
  const navigate = useNavigate();

  const handleCardClick = (tripId) => {
    navigate('/trips', { state: { scrollToTrip: tripId } });
  };

  return (
    <section className="destinations">
      <div className="destinations-header">
        <h2 className="section-title">Popular Destinations</h2>
        <p className="section-subtitle">Hand-picked locations worth exploring</p>
      </div>
      <div className="destinations-grid">
        {destinations.map((dest) => (
          <div
            key={dest.id}
            className={`destination-card ${hoveredId === dest.id ? 'hovered' : ''}`}
            onMouseEnter={() => setHoveredId(dest.id)}
            onMouseLeave={() => setHoveredId(null)}
            onClick={() => handleCardClick(dest.tripId)}
          >
            <div className="card-icon">{dest.image}</div>
            <div className="card-content">
              <h3 className="card-title">{dest.title}</h3>
              <span className="card-country">{dest.country}</span>
              <p className="card-description">{dest.description}</p>
            </div>
            <div className="card-arrow">→</div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Destinations;
