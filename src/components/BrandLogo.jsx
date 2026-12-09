import { Link } from 'react-router-dom';

export default function BrandLogo({ onClick }) {
  return (
    <Link
      to="/"
      className="brand-logo"
      aria-label="Crownstone Quarters home"
      onClick={onClick}
    >
      <img src="/crownstone-icon.png" width="64" height="64" alt="" />
      <span className="brand-logo__wordmark">
        Crownstone
        <span>Quarters</span>
      </span>
    </Link>
  );
}
