import { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import './Trips.css';

const tripsData = [
  {
    id: 1,
    destination: 'Santorini, Greece',
    duration: '7 Days',
    price: '$2,499',
    image: '🇬🇷',
    description: 'Experience the magic of white-washed villages and stunning sunsets',
    itinerary: [
      { day: 1, title: 'Arrival in Oia', activities: 'Sunset at Oia Castle, Welcome dinner' },
      { day: 2, title: 'Beach Day', activities: 'Red Beach, Perissa Beach, Seaside lunch' },
      { day: 3, title: 'Wine Tour', activities: 'Santo Wines, Traditional winery, Wine tasting' },
      { day: 4, title: 'Boat Excursion', activities: 'Caldera cruise, Hot springs, Thirassia island' },
      { day: 5, title: 'Fira Exploration', activities: 'Cable car ride, Shopping, Museum visit' },
      { day: 6, title: 'Free Day', activities: 'Relax, Spa, Optional activities' },
      { day: 7, title: 'Departure', activities: 'Breakfast, Airport transfer' }
    ],
    highlights: ['Sunset views', 'Wine tasting', 'Beach hopping', 'Local cuisine']
  },
  {
    id: 2,
    destination: 'Tokyo, Japan',
    duration: '9 Days',
    price: '$3,299',
    image: '🇯🇵',
    description: 'Blend tradition and innovation in the heart of Japan',
    itinerary: [
      { day: 1, title: 'Tokyo Arrival', activities: 'Shibuya crossing, Harajuku fashion district' },
      { day: 2, title: 'Cultural Day', activities: 'Senso-ji Temple, Meiji Shrine, Traditional tea ceremony' },
      { day: 3, title: 'Modern Tokyo', activities: 'TeamLab Borderless, Akihabara, Tokyo Skytree' },
      { day: 4, title: 'Day Trip to Mt. Fuji', activities: 'Lake Kawaguchi, Fuji views, Hot springs' },
      { day: 5, title: 'Tsukiji Market', activities: 'Sushi breakfast, Ginza shopping, Imperial Palace' },
      { day: 6, title: 'Anime & Gaming', activities: 'Ghibli Museum, Nakano Broadway, Gaming cafes' },
      { day: 7, title: 'Kyoto Day Trip', activities: 'Bullet train, Fushimi Inari, Bamboo forest' },
      { day: 8, title: 'Food Tour', activities: 'Ramen, Izakaya hopping, Street food' },
      { day: 9, title: 'Departure', activities: 'Last-minute shopping, Airport' }
    ],
    highlights: ['Mt. Fuji', 'Traditional temples', 'Modern tech', 'Authentic cuisine']
  },
  {
    id: 3,
    destination: 'Bali, Indonesia',
    duration: '8 Days',
    price: '$1,899',
    image: '🇮🇩',
    description: 'Tropical paradise with ancient temples and lush rice terraces',
    itinerary: [
      { day: 1, title: 'Arrival in Ubud', activities: 'Monkey Forest, Traditional massage' },
      { day: 2, title: 'Rice Terraces', activities: 'Tegalalang terraces, Coffee plantation, Swing' },
      { day: 3, title: 'Temple Tour', activities: 'Tanah Lot, Uluwatu Temple, Kecak dance' },
      { day: 4, title: 'Beach Day', activities: 'Seminyak Beach, Beach club, Sunset cocktails' },
      { day: 5, title: 'Water Adventures', activities: 'Snorkeling, Waterfall trek, Beach BBQ' },
      { day: 6, title: 'Cooking Class', activities: 'Market visit, Balinese cooking, Village tour' },
      { day: 7, title: 'Wellness Day', activities: 'Yoga, Spa treatment, Meditation' },
      { day: 8, title: 'Departure', activities: 'Beach sunrise, Farewell brunch' }
    ],
    highlights: ['Rice terraces', 'Temples', 'Beaches', 'Wellness']
  },
  {
    id: 4,
    destination: 'Iceland',
    duration: '10 Days',
    price: '$4,199',
    image: '🇮🇸',
    description: 'Land of fire and ice with dramatic natural wonders',
    itinerary: [
      { day: 1, title: 'Reykjavik Arrival', activities: 'City tour, Hallgrímskirkja, Local cuisine' },
      { day: 2, title: 'Golden Circle', activities: 'Þingvellir, Geysir, Gullfoss waterfall' },
      { day: 3, title: 'South Coast', activities: 'Seljalandsfoss, Skógafoss, Black sand beach' },
      { day: 4, title: 'Glacier Hike', activities: 'Sólheimajökull glacier, Ice caves' },
      { day: 5, title: 'Jökulsárlón', activities: 'Glacier lagoon, Diamond beach, Boat tour' },
      { day: 6, title: 'East Fjords', activities: 'Scenic drive, Wildlife spotting, Fishing village' },
      { day: 7, title: 'Lake Mývatn', activities: 'Hot springs, Volcanic craters, Nature baths' },
      { day: 8, title: 'Whale Watching', activities: 'Húsavík tour, Marine life, Harbor visit' },
      { day: 9, title: 'Snæfellsnes', activities: 'Peninsula tour, Kirkjufell, Coastal views' },
      { day: 10, title: 'Blue Lagoon', activities: 'Geothermal spa, Relaxation, Departure' }
    ],
    highlights: ['Northern lights', 'Glaciers', 'Waterfalls', 'Hot springs']
  },
  {
    id: 5,
    destination: 'Morocco',
    duration: '8 Days',
    price: '$2,199',
    image: '🇲🇦',
    description: 'Exotic markets, ancient cities, and Sahara adventures',
    itinerary: [
      { day: 1, title: 'Marrakech Arrival', activities: 'Jemaa el-Fnaa, Souks, Mint tea' },
      { day: 2, title: 'Historic Sites', activities: 'Bahia Palace, Koutoubia, Gardens' },
      { day: 3, title: 'Atlas Mountains', activities: 'Berber villages, Mountain trek, Local lunch' },
      { day: 4, title: 'Desert Journey', activities: 'Drive to Sahara, Camel trek, Desert camp' },
      { day: 5, title: 'Sahara Experience', activities: 'Sunrise, Dunes exploration, Stargazing' },
      { day: 6, title: 'Fes Travel', activities: 'Medieval medina, Tanneries, Artisan workshops' },
      { day: 7, title: 'Blue City', activities: 'Chefchaouen, Blue streets, Mountain views' },
      { day: 8, title: 'Return & Departure', activities: 'Marrakech, Souvenir shopping' }
    ],
    highlights: ['Sahara desert', 'Ancient medinas', 'Mountain treks', 'Local cuisine']
  },
  {
    id: 6,
    destination: 'New Zealand',
    duration: '12 Days',
    price: '$4,799',
    image: '🇳🇿',
    description: 'Epic landscapes from mountains to fjords',
    itinerary: [
      { day: 1, title: 'Auckland Arrival', activities: 'Harbor cruise, Sky Tower, Waterfront' },
      { day: 2, title: 'Rotorua', activities: 'Geothermal parks, Maori culture, Hot pools' },
      { day: 3, title: 'Hobbiton', activities: 'Movie set tour, Shire experience, Green Dragon' },
      { day: 4, title: 'Wellington', activities: 'Te Papa Museum, Cable car, Craft beer' },
      { day: 5, title: 'Fly to Queenstown', activities: 'Lake views, Adventure capital arrival' },
      { day: 6, title: 'Adventure Day', activities: 'Bungee jumping, Jet boating, Gondola' },
      { day: 7, title: 'Milford Sound', activities: 'Scenic drive, Fjord cruise, Waterfalls' },
      { day: 8, title: 'Wanaka', activities: 'Lake Wanaka, That Tree, Alpine views' },
      { day: 9, title: 'Mt. Cook', activities: 'Glacier views, Hiking trails, Stargazing' },
      { day: 10, title: 'Tekapo', activities: 'Turquoise lake, Church views, Hot springs' },
      { day: 11, title: 'Christchurch', activities: 'Garden city, Punting, Street art' },
      { day: 12, title: 'Departure', activities: 'Final breakfast, Airport transfer' }
    ],
    highlights: ['Fjords', 'Adventure sports', 'Hobbiton', 'Alpine scenery']
  }
];

const Trips = () => {
  const [selectedTrip, setSelectedTrip] = useState(null);
  const [hoveredDay, setHoveredDay] = useState(null);
  const location = useLocation();
  const tripRefs = useRef({});

  useEffect(() => {
    if (location.state?.scrollToTrip) {
      const tripId = location.state.scrollToTrip;
      setSelectedTrip(tripId);

      setTimeout(() => {
        const tripElement = tripRefs.current[tripId];
        if (tripElement) {
          tripElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 100);
    }
  }, [location.state]);

  return (
    <div className="trips-page">
      <div className="trips-hero">
        <h1 className="trips-title">
          Curated <span className="gradient-text">Itineraries</span>
        </h1>
        <p className="trips-subtitle">Handcrafted journeys for unforgettable experiences</p>
      </div>

      <div className="trips-container">
        {tripsData.map((trip) => (
          <div
            key={trip.id}
            ref={(el) => (tripRefs.current[trip.id] = el)}
            className={`trip-card ${selectedTrip === trip.id ? 'expanded' : ''}`}
            onClick={() => setSelectedTrip(selectedTrip === trip.id ? null : trip.id)}
          >
            <div className="trip-header">
              <div className="trip-icon">{trip.image}</div>
              <div className="trip-info">
                <h2 className="trip-destination">{trip.destination}</h2>
                <p className="trip-description">{trip.description}</p>
              </div>
              <div className="trip-meta">
                <div className="meta-item">
                  <span className="meta-label">Duration</span>
                  <span className="meta-value">{trip.duration}</span>
                </div>
                <div className="meta-item">
                  <span className="meta-label">From</span>
                  <span className="meta-value price">{trip.price}</span>
                </div>
              </div>
            </div>

            {selectedTrip === trip.id && (
              <div className="trip-details">
                <div className="highlights-section">
                  <h3 className="section-title">Highlights</h3>
                  <div className="highlights-grid">
                    {trip.highlights.map((highlight, idx) => (
                      <div key={idx} className="highlight-tag">
                        ✦ {highlight}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="itinerary-section">
                  <h3 className="section-title">Day-by-Day Itinerary</h3>
                  <div className="timeline">
                    {trip.itinerary.map((day) => (
                      <div
                        key={day.day}
                        className={`timeline-item ${hoveredDay === day.day ? 'active' : ''}`}
                        onMouseEnter={(e) => {
                          e.stopPropagation();
                          setHoveredDay(day.day);
                        }}
                        onMouseLeave={(e) => {
                          e.stopPropagation();
                          setHoveredDay(null);
                        }}
                      >
                        <div className="timeline-marker">
                          <div className="marker-dot"></div>
                          <div className="marker-line"></div>
                        </div>
                        <div className="timeline-content">
                          <div className="day-header">
                            <span className="day-number">Day {day.day}</span>
                            <h4 className="day-title">{day.title}</h4>
                          </div>
                          {hoveredDay === day.day && (
                            <p className="day-activities">{day.activities}</p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <button className="book-btn">Book This Trip</button>
              </div>
            )}

            <div className="expand-indicator">
              {selectedTrip === trip.id ? '−' : '+'}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Trips;
