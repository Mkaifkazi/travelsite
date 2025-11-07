import './Features.css';

const features = [
  {
    id: 1,
    icon: '✈️',
    title: 'Curated Experiences',
    description: 'Hand-picked destinations and activities tailored to your preferences'
  },
  {
    id: 2,
    icon: '🎯',
    title: 'Local Experts',
    description: 'Connect with guides who know the hidden gems and authentic culture'
  },
  {
    id: 3,
    icon: '💫',
    title: 'Seamless Planning',
    description: 'From booking to exploring, we handle the details so you can focus on the experience'
  }
];

const Features = () => {
  return (
    <section className="features">
      <div className="features-content">
        <h2 className="features-title">Why Travel With Us</h2>
        <div className="features-grid">
          {features.map((feature) => (
            <div key={feature.id} className="feature-card">
              <div className="feature-icon">{feature.icon}</div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
