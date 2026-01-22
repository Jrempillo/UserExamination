import "./Footer.css";

const Footer = () => (
  <footer className="main-footer">
    <div className="footer-content">
      <p>
        &copy; {new Date().getFullYear()} Your Company. All rights reserved.
      </p>
      <div className="footer-links">
        <a href="#privacy">Privacy Policy</a>
        <a href="#terms">Terms</a>
        <a href="#contact">Contact</a>
      </div>
    </div>
  </footer>
);
export default Footer;