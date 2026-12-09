import { Link } from 'react-router-dom';
import { FiArrowUpRight, FiMail, FiMapPin, FiPhone } from 'react-icons/fi';
import BrandLogo from './BrandLogo';
import './SiteFooter.css';

const NAV_LINKS = [
  ['About us', '/about'],
  ['How it works', '/how'],
  ['Our stays', '/portfolio'],
  ['Contact', '/contact'],
];

const SERVICES = [
  'Guaranteed Rent',
  'Short-stay Management',
  'Guest Screening',
  'Owner Reporting',
];

const year = new Date().getFullYear();

export default function SiteFooter() {
  return (
    <footer className="site-footer" aria-labelledby="footer-title">
      <div className="site-footer__inner">
        <div className="site-footer__brand">
          <BrandLogo />
          <p id="footer-title">
            Airbnb management and guaranteed rent in Sydney.
          </p>
          <Link className="text-link" to="/contact">
            Get an appraisal
            <FiArrowUpRight aria-hidden="true" />
          </Link>
        </div>

        <nav className="site-footer__group" aria-label="Footer navigation">
          <h2>Explore</h2>
          <ul>
            {NAV_LINKS.map(([label, to]) => (
              <li key={to}>
                <Link to={to}>{label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="site-footer__group">
          <h2>Services</h2>
          <ul>
            {SERVICES.map((service) => (
              <li key={service}>
                <span>{service}</span>
              </li>
            ))}
          </ul>
        </div>

        <address className="site-footer__contact">
          <h2>Contact</h2>
          <a href="tel:+61431851428">
            <FiPhone aria-hidden="true" />
            <span>0431 851 428</span>
          </a>
          <a href="mailto:properties@crownstonequarters.com">
            <FiMail aria-hidden="true" />
            <span>properties@crownstonequarters.com</span>
          </a>
          <p>
            <FiMapPin aria-hidden="true" />
            <span>Sydney, NSW</span>
          </p>
        </address>
      </div>

      <div className="site-footer__bar">
        <p>© {year} Crownstone Quarters. All rights reserved.</p>
      </div>
    </footer>
  );
}
