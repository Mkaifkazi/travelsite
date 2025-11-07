import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-cta">
          <h2 className="footer-title">Ready to explore?</h2>
          <p className="footer-subtitle">Join thousands of travelers discovering the world</p>
          <div className="newsletter">
            <input
              type="email"
              placeholder="Enter your email"
              className="newsletter-input"
            />
            <button className="newsletter-btn">Get Started</button>
          </div>
        </div>
        <div className="footer-bottom">
          <p className="footer-text">© 2025 TravelSite. Crafted for explorers.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
