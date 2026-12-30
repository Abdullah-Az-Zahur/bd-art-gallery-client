import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="site-footer">
    <div className="footer-inner">
      <Link to="/" className="brand footer-brand">
        <img src="/BD%20Art%20icon.png" alt="" />
        <span>BD <strong>Art Gallery</strong></span>
      </Link>
      <p>A home for the color, craft, and creativity of Bangladesh.</p>
      <span className="footer-copy">© {new Date().getFullYear()} BD Art Gallery</span>
    </div>
  </footer>
);

export default Footer;
