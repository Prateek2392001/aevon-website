import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <Link className="brand" to="/">
            AEVON
          </Link>
          <p className="eyebrow">TIME BEYOND LIMITS</p>
          <p className="footer-copy">
            Contemporary timepieces shaped by precision, purpose and timeless
            design.
          </p>
        </div>
        <div>
          <h3>Explore</h3>
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/collection">Collection</Link>
          <Link to="/contact">Contact</Link>
        </div>
        <div>
          <h3>Collection</h3>
          <Link to="/collection">Chronograph</Link>
          <Link to="/collection">Classic</Link>
          <Link to="/collection">Minimal</Link>
          <Link to="/collection">Sport</Link>
        </div>
        <div>
          <h3>Contact</h3>
          <a href="mailto:arjit@aevon.com">arjit@aevon.com</a>
          <a href="tel:+919306158152">+91 9306158152 </a>
          <span>Noida, Uttar Pradesh</span>
          <div className="socials">
            <a href="#" aria-label="Instagram">
              IG
            </a>
            <a href="#" aria-label="Facebook">
              FB
            </a>
            <a href="#" aria-label="LinkedIn">
              LI
            </a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 AEVON. All Rights Reserved.</span>
        <div>
          <a href="#privacy">Privacy Policy</a>
          <a href="#terms">Terms &amp; Conditions</a>
        </div>
      </div>
    </footer>
  );
}
