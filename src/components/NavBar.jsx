import { NavLink, Routes, Route, Link } from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';
import { FiArrowRight, FiMenu, FiX } from 'react-icons/fi';
import Home from '../pages/Home';
import About from '../pages/About';
import HowItWorks from '../pages/HowItWorks';
import Contact from '../pages/Contact';
import Portfolio from '../pages/Portfolio';
import BrandLogo from './BrandLogo';
import SiteFooter from './SiteFooter';

const NAV_LINKS = [
  ['How it works', '/how'],
  ['About us', '/about'],
  ['Our stays', '/portfolio'],
  ['Contact', '/contact'],
];

export default function NavBar() {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef(null);
  const drawerRef = useRef(null);

  useEffect(() => {
    if (!open) return;

    const drawer = drawerRef.current;
    const trigger = triggerRef.current;
    drawer.showModal();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const desktop = window.matchMedia('(min-width: 861px)');
    const closeOnDesktop = (event) => {
      if (event.matches) setOpen(false);
    };
    desktop.addEventListener('change', closeOnDesktop);

    return () => {
      desktop.removeEventListener('change', closeOnDesktop);
      drawer.close();
      document.body.style.overflow = previousOverflow;
      trigger?.focus({ preventScroll: true });
    };
  }, [open]);

  const closeMenu = () => setOpen(false);

  return (
    <>
      <header className="nav">
        <div className="nav__inner">
          <BrandLogo />
          <nav className="nav__links" aria-label="Main navigation">
            {NAV_LINKS.map(([label, to]) => (
              <NavLink key={to} to={to}>
                {label}
              </NavLink>
            ))}
          </nav>
          <Link className="btn btn-primary nav__appraisal" to="/contact">
            Get an appraisal <FiArrowRight aria-hidden="true" />
          </Link>
          <button
            className="nav__menu"
            type="button"
            ref={triggerRef}
            aria-expanded={open}
            aria-controls="mobile-drawer"
            onClick={() => setOpen(true)}
          >
            <FiMenu aria-hidden="true" /> Menu
          </button>
        </div>
      </header>

      <dialog
        id="mobile-drawer"
        className="mobile-menu"
        ref={drawerRef}
        aria-label="Mobile menu"
        onCancel={(event) => {
          event.preventDefault();
          closeMenu();
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeMenu();
        }}
      >
        <div className="mobile-menu__panel">
          <div className="mobile-menu__header">
            <BrandLogo onClick={closeMenu} />
            <button type="button" className="nav__menu" onClick={closeMenu}>
              <FiX aria-hidden="true" /> Close
            </button>
          </div>
          <nav aria-label="Mobile navigation">
            {NAV_LINKS.map(([label, to]) => (
              <NavLink key={to} to={to} onClick={closeMenu}>
                {label} <FiArrowRight aria-hidden="true" />
              </NavLink>
            ))}
          </nav>
          <Link className="btn btn-primary" to="/contact" onClick={closeMenu}>
            Get an appraisal <FiArrowRight aria-hidden="true" />
          </Link>
        </div>
      </dialog>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/how" element={<HowItWorks />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/portfolio" element={<Portfolio />} />
      </Routes>
      <SiteFooter />
    </>
  );
}
